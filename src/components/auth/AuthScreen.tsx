import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CloudEdge, PillBadge, StarfieldDecor } from "../ui/PetitDecor";
import { colors } from "../../constants/styles";
import { useAuth } from "../../contexts/AuthContext";
import {
  signInWithEmail,
  signUpWithEmail,
} from "../../services/authService";

type AuthMode = "signIn" | "signUp";

export function AuthScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<AuthMode>("signIn");
  const { user, error: sessionError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrorMessage(null);
    setNoticeMessage(null);
    setPassword("");
    setConfirmPassword("");
  };

  const validateForm = () => {
    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return "Masukkan alamat email yang valid.";
    }
    if (password.length < 8) return "Kata sandi harus terdiri dari minimal 8 karakter.";
    if (mode === "signUp" && password !== confirmPassword) {
      return "Konfirmasi kata sandi belum cocok.";
    }
    return null;
  };

  const submitAuth = async () => {
    setErrorMessage(null);
    setNoticeMessage(null);

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === "signUp") {
        const result = await signUpWithEmail({ email: email.trim(), password });
        if (!result.hasSession) {
          switchMode("signIn");
          setEmail(result.email);
          setNoticeMessage(`Akun untuk ${result.email} dibuat. Periksa email untuk verifikasi, lalu masuk.`);
          return;
        }
      } else {
        await signInWithEmail({ email: email.trim(), password });
      }

      router.replace("/");
    } catch (cause) {
      console.error(`[Auth] ${mode === "signUp" ? "Pendaftaran" : "Masuk"} gagal:`, cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Autentikasi gagal. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={screenStyles.keyboardView}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={screenStyles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={[screenStyles.nightHeader, { paddingTop: insets.top + 28 }]}>
          <StarfieldDecor />
          <PillBadge label="GACHA VERSE" tone="gold" />
          <Text style={screenStyles.heroTitle}>Selamat Datang!</Text>
          <Text style={screenStyles.heroSubtitle}>
            Masuk untuk menyimpan koleksi planet dan progres gacha ke akunmu.
          </Text>
          <CloudEdge />
        </View>

        <View style={screenStyles.card}>
          {/* Pill Mode Switcher */}
          <View style={screenStyles.modeTabs}>
            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={() => switchMode("signIn")}
              style={[screenStyles.modeTab, mode === "signIn" && screenStyles.modeTabActive]}
            >
              <Text style={[screenStyles.modeTabText, mode === "signIn" && screenStyles.modeTabTextActive]}>
                Masuk
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={() => switchMode("signUp")}
              style={[screenStyles.modeTab, mode === "signUp" && screenStyles.modeTabActive]}
            >
              <Text style={[screenStyles.modeTabText, mode === "signUp" && screenStyles.modeTabTextActive]}>
                Daftar Akun
              </Text>
            </Pressable>
          </View>

          <Text style={screenStyles.title}>{mode === "signUp" ? "Buat Akun Baru" : "Masuk ke Akun"}</Text>
          <Text style={screenStyles.subtitle}>
            {mode === "signUp"
              ? "Lengkapi email dan kata sandi untuk mulai mengoleksi."
              : "Gunakan email yang sudah terdaftar di Gacha Verse."}
          </Text>

          <View style={screenStyles.form}>
            {sessionError ? (
              <View style={screenStyles.errorBox}>
                <Text accessibilityRole="alert" style={screenStyles.error}>{sessionError}</Text>
              </View>
            ) : null}

            {user?.is_anonymous ? (
              <Text style={screenStyles.guestNote}>
                Sesi tamu aktif di perangkat ini. Akun email baru memiliki koleksi terpisah dari sesi tamu.
              </Text>
            ) : null}

            <Text style={screenStyles.inputLabel}>EMAIL</Text>
            <TextInput
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="nama@email.com"
              placeholderTextColor={colors.textSecondary}
              style={screenStyles.input}
              value={email}
            />

            <Text style={screenStyles.inputLabel}>KATA SANDI</Text>
            <TextInput
              autoCapitalize="none"
              autoComplete={mode === "signUp" ? "new-password" : "current-password"}
              onChangeText={setPassword}
              placeholder="Minimal 8 karakter"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
              style={screenStyles.input}
              value={password}
            />

            {mode === "signUp" ? (
              <>
                <Text style={screenStyles.inputLabel}>KONFIRMASI KATA SANDI</Text>
                <TextInput
                  autoCapitalize="none"
                  autoComplete="new-password"
                  onChangeText={setConfirmPassword}
                  placeholder="Ulangi kata sandi"
                  placeholderTextColor={colors.textSecondary}
                  secureTextEntry
                  style={screenStyles.input}
                  value={confirmPassword}
                />
              </>
            ) : null}

            {errorMessage ? (
              <View style={screenStyles.errorBox}>
                <Text accessibilityRole="alert" style={screenStyles.error}>{errorMessage}</Text>
              </View>
            ) : null}
            {noticeMessage ? (
              <View style={screenStyles.noticeBox}>
                <Text style={screenStyles.notice}>{noticeMessage}</Text>
              </View>
            ) : null}

            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={() => void submitAuth()}
              style={({ pressed }) => [screenStyles.primaryButton, pressed && screenStyles.pressed, isSubmitting && screenStyles.disabled]}
            >
              {isSubmitting ? <ActivityIndicator color={colors.espresso} /> : (
                <Text style={screenStyles.primaryButtonText}>{mode === "signUp" ? "BUAT AKUN" : "MASUK"}</Text>
              )}
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={() => switchMode(mode === "signUp" ? "signIn" : "signUp")}
              style={screenStyles.modeButton}
            >
              <Text style={screenStyles.modeButtonText}>
                {mode === "signUp" ? "Sudah punya akun? Masuk di sini" : "Belum punya akun? Daftar sekarang"}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const screenStyles = StyleSheet.create({
  keyboardView: { flex: 1, backgroundColor: colors.bg },
  scrollContent: { flexGrow: 1, paddingBottom: 36 },
  nightHeader: {
    backgroundColor: colors.nightTop,
    paddingHorizontal: 22,
    paddingBottom: 42,
    position: "relative",
    overflow: "hidden",
  },
  heroTitle: {
    color: colors.textOnNight,
    fontSize: 28,
    fontWeight: "900",
    marginTop: 12,
  },
  heroSubtitle: {
    color: colors.textNightMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  card: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    marginTop: -12,
    marginHorizontal: 16,
    backgroundColor: colors.bgCard,
    borderColor: colors.bgCardWhite,
    borderWidth: 2,
    borderRadius: 28,
    padding: 20,
    shadowColor: colors.espresso,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  modeTabs: {
    flexDirection: "row",
    backgroundColor: colors.bgCard2,
    borderRadius: 999,
    padding: 4,
    marginBottom: 18,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 999,
    alignItems: "center",
  },
  modeTabActive: {
    backgroundColor: colors.accent,
  },
  modeTabText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: "800",
  },
  modeTabTextActive: {
    color: colors.espresso,
  },
  title: { color: colors.textPrimary, fontSize: 20, fontWeight: "900" },
  subtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 4, marginBottom: 16 },
  guestNote: {
    color: colors.warningText,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    backgroundColor: colors.warningBg,
    padding: 12,
    borderRadius: 14,
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 12,
  },
  form: { gap: 8 },
  inputLabel: { color: colors.textSecondary, fontSize: 10, fontWeight: "900", letterSpacing: 1, marginTop: 6 },
  input: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.bgCardWhite,
    borderRadius: 16,
    color: colors.textPrimary,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: 999,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
    paddingHorizontal: 16,
  },
  primaryButtonText: { color: colors.espresso, fontSize: 13, fontWeight: "900", letterSpacing: 1 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.55 },
  modeButton: { alignSelf: "center", paddingVertical: 10, paddingHorizontal: 12 },
  modeButtonText: { color: colors.teal, fontSize: 12, fontWeight: "700" },
  errorBox: {
    backgroundColor: colors.errorBg,
    borderColor: colors.errorBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    marginTop: 6,
  },
  error: { color: colors.errorText, fontSize: 11, lineHeight: 16 },
  noticeBox: {
    backgroundColor: colors.successBg,
    borderColor: colors.successBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    marginTop: 6,
  },
  notice: { color: colors.successText, fontSize: 11, lineHeight: 16 },
});
