import Constants, { ExecutionEnvironment } from "expo-constants";
import * as Device from "expo-device";
import { AndroidImportance } from "expo-notifications";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { getSupabaseClient } from "./supabaseClient";

const NOTIFICATION_CHANNEL_ID = "gacha-reminders-v2";
const DAILY_REMINDER_KIND = "daily-gacha-reminder";
const GACHA_BANNER_URL = "/gacha/cat";
const GACHA_NOTIFICATION_URLS = {
  "/gacha/cat": "/gacha/cat",
  "/gacha/gokil": "/gacha/gokil",
  "/gacha/food": "/gacha/food",
  "/gacha/mc": "/gacha/mc",
} as const;
type GachaNotificationUrl = (typeof GACHA_NOTIFICATION_URLS)[keyof typeof GACHA_NOTIFICATION_URLS];

function isExpoGo(): boolean {
  return (
    Constants.executionEnvironment === ExecutionEnvironment.StoreClient &&
    Constants.expoVersion !== null
  );
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

function ensureNativePlatform(): void {
  if (Platform.OS === "web") {
    throw new Error("Notifikasi perangkat hanya tersedia pada Android dan iOS.");
  }
}

async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== "android" || isExpoGo()) return;

  await Notifications.setNotificationChannelAsync(NOTIFICATION_CHANNEL_ID, {
    name: "Pengingat Gacha",
    importance: AndroidImportance.DEFAULT,
  });
}

async function requestNotificationPermission(prepareAndroidChannel = false): Promise<void> {
  ensureNativePlatform();
  if (prepareAndroidChannel) await ensureAndroidChannel();

  const existingPermission = await Notifications.getPermissionsAsync();
  if (existingPermission.granted) return;

  const requestedPermission = await Notifications.requestPermissionsAsync();
  if (!requestedPermission.granted) {
    throw new Error("Izin notifikasi belum diberikan. Aktifkan izin di pengaturan perangkat.");
  }
}

export async function isDailyGachaReminderScheduled(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
  return scheduledNotifications.some(
    (notification) => notification.content.data?.kind === DAILY_REMINDER_KIND,
  );
}

export async function scheduleDailyGachaReminder(): Promise<void> {
  await requestNotificationPermission(true);

  const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
  const existingReminders = scheduledNotifications.filter(
    (notification) => notification.content.data?.kind === DAILY_REMINDER_KIND,
  );
  await Promise.all(
    existingReminders.map((notification) =>
      Notifications.cancelScheduledNotificationAsync(notification.identifier),
    ),
  );

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Pull gratis harianmu sudah menunggu!",
      body: "Buka banner Cat dan coba keberuntunganmu hari ini.",
      data: { kind: DAILY_REMINDER_KIND, url: GACHA_BANNER_URL },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 20,
      minute: 0,
    },
  });
}

export async function cancelDailyGachaReminder(): Promise<void> {
  ensureNativePlatform();
  const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
  const reminders = scheduledNotifications.filter(
    (notification) => notification.content.data?.kind === DAILY_REMINDER_KIND,
  );

  await Promise.all(
    reminders.map((notification) =>
      Notifications.cancelScheduledNotificationAsync(notification.identifier),
    ),
  );
}

export async function registerExpoPushToken(): Promise<string> {
  ensureNativePlatform();
  if (Platform.OS === "android" && isExpoGo()) {
    throw new Error("Push jarak jauh Android tidak tersedia di Expo Go. Gunakan development build untuk mendaftarkan token.");
  }
  if (!Device.isDevice) {
    throw new Error("Token push dapat didaftarkan dari perangkat fisik.");
  }

  await requestNotificationPermission(true);

  const projectId = Constants.easConfig?.projectId ?? Constants.expoConfig?.extra?.eas?.projectId;
  if (!projectId) {
    throw new Error(
      "EAS project ID belum tersedia. Jalankan `npx eas-cli@latest init`, lalu muat ulang aplikasi.",
    );
  }

  const token = await Notifications.getExpoPushTokenAsync({ projectId });
  return token.data;
}

export async function saveExpoPushToken(token: string): Promise<void> {
  const client = getSupabaseClient();
  const { data, error: userError } = await client.auth.getUser();

  if (userError) {
    throw new Error(`Gagal memverifikasi akun Supabase: ${userError.message}`);
  }
  if (!data.user) {
    throw new Error("Sesi akun tidak tersedia. Masuk kembali sebelum mendaftarkan token push.");
  }

  const { error } = await client.from("gacha_push_tokens").upsert(
    {
      user_id: data.user.id,
      expo_push_token: token,
      platform: Platform.OS,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id", defaultToNull: false },
  );

  if (error) {
    throw new Error(`Gagal menyimpan token push: ${error.message}`);
  }
}

export async function sendCatBannerTestPush(token: string): Promise<void> {
  const response = await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-encoding": "gzip, deflate",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to: token,
      sound: "default",
      title: "Banner Cat menunggumu!",
      body: "Ketuk notifikasi untuk membuka banner Cat.",
      data: { kind: "banner-announcement", url: GACHA_BANNER_URL },
    }),
  });

  const responseText = await response.text();
  if (!response.ok) {
    throw new Error(`Expo Push API gagal (HTTP ${response.status}): ${responseText}`);
  }

  let result: {
    data?: { status?: string; message?: string } | { status?: string; message?: string }[];
  };
  try {
    result = JSON.parse(responseText) as typeof result;
  } catch {
    throw new Error("Respons dari Expo Push Service tidak dapat dibaca.");
  }

  const ticket = Array.isArray(result.data) ? result.data[0] : result.data;
  if (ticket?.status === "error") {
    throw new Error(ticket.message ?? "Expo Push Service menolak pesan push.");
  }
}

export function getGachaNotificationUrl(data: Record<string, unknown>): GachaNotificationUrl | null {
  const url = data.url;
  if (typeof url !== "string") return null;
  return GACHA_NOTIFICATION_URLS[url as keyof typeof GACHA_NOTIFICATION_URLS] ?? null;
}
