import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DottedDivider, PillBadge } from "../ui/PetitDecor";
import { colors } from "../../constants/styles";
import { useAuth } from "../../contexts/AuthContext";
import { signOutCurrentUser } from "../../services/authService";
import { loadProfileAvatar, saveProfileAvatar } from "../../services/profileAvatarService";
import { NotificationSettingsCard } from "../notifications/NotificationSettingsCard";
import { DeviceAccessCard } from "./DeviceAccessCard";

export function AccountScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);

  useEffect(() => {
    let isActive = true;
    const userId = user?.id;
    if (!userId) return () => { isActive = false; };

    void loadProfileAvatar(userId)
      .then((uri) => { if (isActive) setAvatarUri(uri); })
      .catch((cause: unknown) => console.error("[ProfileAvatar] Gagal memuat foto profil:", cause));

    return () => { isActive = false; };
  }, [user?.id]);

  const updateAvatar = async (uri: string, fileName?: string | null, mimeType?: string | null) => {
    const userId = user?.id ?? "local-player";
    setIsSavingAvatar(true);
    setErrorMessage(null);
    try {
      const savedUri = await saveProfileAvatar(userId, uri, fileName, mimeType);
      setAvatarUri(savedUri);
    } catch (cause) {
      console.error("[ProfileAvatar] Gagal menyimpan foto profil:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Foto profil gagal disimpan.");
      throw cause;
    } finally {
      setIsSavingAvatar(false);
    }
  };

  const signOut = async () => {
    setIsSigningOut(true);
    setErrorMessage(null);

    try {
      await signOutCurrentUser();
    } catch (cause) {
      console.error("[Auth] Gagal keluar:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal keluar dari akun.");
      setIsSigningOut(false);
    }
  };

  return (
    <View style={accountStyles.screen}>
      {/* Cozy Espresso Top Bar */}
      <View style={[accountStyles.topBar, { paddingTop: insets.top + 10 }]}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={({ pressed }) => [accountStyles.backButton, pressed && accountStyles.pressed]}
        >
          <Text style={accountStyles.backText}>‹ Kembali</Text>
        </Pressable>
        <Text style={accountStyles.topTitle}>Akun Pemain</Text>
        <View style={accountStyles.topSpacer} />
      </View>

      <ScrollView contentContainerStyle={accountStyles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={accountStyles.content}>
          <View style={accountStyles.card}>
            <PillBadge label="PEMAIN TERHUBUNG" tone="teal" />
            <Text style={accountStyles.title}>Profil Akun</Text>
            <DottedDivider style={accountStyles.divider} />
            <View style={accountStyles.profileRow}>
              <View style={accountStyles.avatarFrame}>
                {avatarUri ? (
                  <Image source={{ uri: avatarUri }} style={accountStyles.avatar} accessibilityLabel="Foto profil akun" />
                ) : (
                  <Text style={accountStyles.avatarPlaceholder}>?</Text>
                )}
                {isSavingAvatar ? <ActivityIndicator style={accountStyles.avatarLoader} color={colors.espresso} /> : null}
              </View>
              <View style={accountStyles.profileDetails}>
                <Text style={accountStyles.label}>SEDANG MASUK SEBAGAI</Text>
                <Text style={accountStyles.email}>{user?.email ?? "Email tidak tersedia"}</Text>
                <Text style={accountStyles.avatarHint}>{avatarUri ? "Foto profil aktif" : "Belum ada foto profil"}</Text>
              </View>
            </View>

            {errorMessage ? (
              <View style={accountStyles.errorBox}>
                <Text accessibilityRole="alert" style={accountStyles.error}>{errorMessage}</Text>
              </View>
            ) : null}

            <Pressable
              accessibilityRole="button"
              disabled={isSigningOut}
              onPress={() => void signOut()}
              style={({ pressed }) => [accountStyles.signOutButton, pressed && accountStyles.pressed, isSigningOut && accountStyles.disabled]}
            >
              {isSigningOut ? <ActivityIndicator color={colors.espresso} /> : <Text style={accountStyles.signOutText}>KELUAR AKUN</Text>}
            </Pressable>
          </View>

          <DeviceAccessCard onAvatarSelected={updateAvatar} />
          {user?.id ? <NotificationSettingsCard /> : null}
        </View>
      </ScrollView>
    </View>
  );
}

const accountStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    backgroundColor: colors.espresso,
    paddingHorizontal: 16,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "#FFFFFF1A",
  },
  backText: { color: colors.textOnNight, fontSize: 12, fontWeight: "800" },
  topTitle: { color: colors.accent, fontSize: 16, fontWeight: "900", letterSpacing: 0.6 },
  topSpacer: { width: 84 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 18, paddingBottom: 36 },
  content: { width: "100%", maxWidth: 460, alignSelf: "center" },
  card: {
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
  title: { color: colors.textPrimary, fontSize: 20, fontWeight: "900", marginTop: 10 },
  divider: { marginVertical: 14 },
  label: { color: colors.textSecondary, fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  email: { color: colors.textPrimary, fontSize: 15, fontWeight: "700", marginTop: 6 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 14, marginTop: 4 },
  avatarFrame: { width: 72, height: 72, borderRadius: 36, overflow: "hidden", alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: colors.accent, backgroundColor: colors.bgCard2 },
  avatar: { width: "100%", height: "100%", borderRadius: 36 },
  avatarPlaceholder: { color: colors.textSecondary, fontSize: 26, fontWeight: "900" },
  avatarLoader: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "#ffffffaa" },
  profileDetails: { flex: 1, minWidth: 0 },
  avatarHint: { color: colors.textSecondary, fontSize: 10, marginTop: 5 },
  signOutButton: {
    minHeight: 48,
    borderRadius: 999,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    paddingHorizontal: 16,
  },
  signOutText: { color: colors.espresso, fontSize: 12, fontWeight: "900", letterSpacing: 1 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.55 },
  errorBox: {
    backgroundColor: colors.errorBg,
    borderColor: colors.errorBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    marginTop: 14,
  },
  error: { color: colors.errorText, fontSize: 11, lineHeight: 16 },
});
