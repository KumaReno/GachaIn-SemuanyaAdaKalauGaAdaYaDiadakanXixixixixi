import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { DottedDivider, PillBadge } from "../ui/PetitDecor";
import { colors } from "../../constants/styles";
import {
  cancelDailyGachaReminder,
  isDailyGachaReminderScheduled,
  registerExpoPushToken,
  saveExpoPushToken,
  scheduleDailyGachaReminder,
  sendCatBannerTestPush,
} from "../../services/notificationService";

export function NotificationSettingsCard() {
  const [isReminderEnabled, setIsReminderEnabled] = useState(false);
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<"reminder" | "register" | "send" | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    void isDailyGachaReminderScheduled()
      .then((isScheduled) => {
        if (isCurrent) setIsReminderEnabled(isScheduled);
      })
      .catch((cause: unknown) => {
        console.error("[Notifications] Gagal membaca pengingat terjadwal:", cause);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const updateReminder = async () => {
    setBusyAction("reminder");
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      if (isReminderEnabled) {
        await cancelDailyGachaReminder();
        setIsReminderEnabled(false);
        setStatusMessage("Pengingat pull harian dimatikan.");
      } else {
        await scheduleDailyGachaReminder();
        setIsReminderEnabled(true);
        setStatusMessage("Pengingat pull harian dijadwalkan setiap pukul 20.00.");
      }
    } catch (cause) {
      console.error("[Notifications] Gagal mengubah pengingat:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal mengubah pengingat.");
    } finally {
      setBusyAction(null);
    }
  };

  const registerToken = async () => {
    setBusyAction("register");
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const token = await registerExpoPushToken();
      await saveExpoPushToken(token);
      setPushToken(token);
      setStatusMessage("Token push berhasil didaftarkan ke akun ini.");
    } catch (cause) {
      console.error("[Notifications] Gagal mendaftarkan token push:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal mendaftarkan token push.");
    } finally {
      setBusyAction(null);
    }
  };

  const sendTestPush = async () => {
    if (!pushToken) return;

    setBusyAction("send");
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      await sendCatBannerTestPush(pushToken);
      setStatusMessage("Push uji dikirim. Ketuk notifikasi yang masuk untuk membuka banner Cat.");
    } catch (cause) {
      console.error("[Notifications] Gagal mengirim push uji:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal mengirim push uji.");
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <View style={styles.card}>
      <PillBadge label="NOTIFIKASI" tone="cream" />
      <Text style={styles.title}>Pengingat & Push</Text>
      <Text style={styles.description}>
        Pengingat lokal berjalan setiap hari pukul 20.00. Push uji dikirim ke perangkat ini dan
        membuka banner Cat saat diketuk.
      </Text>

      {Platform.OS === "web" ? (
        <View style={styles.webNoteBox}>
          <Text style={styles.note}>Notifikasi perangkat hanya dapat diuji di Android atau iOS.</Text>
        </View>
      ) : null}

      <DottedDivider style={styles.divider} />

      <View style={styles.actions}>
        <ActionButton
          label={busyAction === "reminder"
            ? "MEMPROSES..."
            : isReminderEnabled
              ? "MATIKAN PENGINGAT HARIAN"
              : "AKTIFKAN PENGINGAT HARIAN"}
          onPress={() => void updateReminder()}
          disabled={busyAction !== null || Platform.OS === "web"}
          secondary={isReminderEnabled}
        />
        <ActionButton
          label={busyAction === "register" ? "MENDAFTARKAN TOKEN..." : "DAFTARKAN TOKEN PUSH"}
          onPress={() => void registerToken()}
          disabled={busyAction !== null || Platform.OS === "web"}
        />
        <ActionButton
          label={busyAction === "send" ? "MENGIRIM PUSH..." : "KIRIM PUSH UJI"}
          onPress={() => void sendTestPush()}
          disabled={busyAction !== null || !pushToken || Platform.OS === "web"}
          secondary
        />
      </View>

      {busyAction ? (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.teal} />
          <Text style={styles.note}>Sedang memproses notifikasi...</Text>
        </View>
      ) : null}
      {pushToken ? (
        <Text selectable style={styles.token}>
          TOKEN: {pushToken}
        </Text>
      ) : null}
      {statusMessage ? (
        <View style={styles.successBox}>
          <Text style={styles.success}>{statusMessage}</Text>
        </View>
      ) : null}
      {errorMessage ? (
        <View style={styles.errorBox}>
          <Text accessibilityRole="alert" style={styles.error}>{errorMessage}</Text>
        </View>
      ) : null}
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  disabled,
  secondary = false,
}: {
  label: string;
  onPress: () => void;
  disabled: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondaryButton,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 16,
    width: "100%",
    backgroundColor: colors.bgCard,
    borderColor: colors.bgCardWhite,
    borderWidth: 2,
    borderRadius: 24,
    padding: 20,
    shadowColor: colors.espresso,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  title: { color: colors.textPrimary, fontSize: 18, fontWeight: "900", marginTop: 10 },
  description: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 6 },
  webNoteBox: {
    backgroundColor: colors.bgCard2,
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
  },
  note: { color: colors.textSecondary, fontSize: 11, lineHeight: 16 },
  divider: { marginVertical: 14 },
  actions: { gap: 10 },
  button: {
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  secondaryButton: { borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.bgCardWhite },
  buttonText: { color: colors.espresso, fontSize: 11, fontWeight: "900", letterSpacing: 0.8, textAlign: "center" },
  secondaryButtonText: { color: colors.textPrimary },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.5 },
  loading: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12 },
  token: { color: colors.textSecondary, fontSize: 10, lineHeight: 15, marginTop: 12 },
  successBox: {
    backgroundColor: colors.successBg,
    borderColor: colors.successBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    marginTop: 12,
  },
  success: { color: colors.successText, fontSize: 11, lineHeight: 16 },
  errorBox: {
    backgroundColor: colors.errorBg,
    borderColor: colors.errorBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    marginTop: 12,
  },
  error: { color: colors.errorText, fontSize: 11, lineHeight: 16 },
});
