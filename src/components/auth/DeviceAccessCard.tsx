import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import * as Device from "expo-device";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { CameraType } from "expo-camera";
import { DottedDivider, PillBadge } from "../ui/PetitDecor";
import { colors } from "../../constants/styles";

type DeviceAccessCardProps = {
  onAvatarSelected: (uri: string, fileName?: string | null, mimeType?: string | null) => Promise<void>;
};

export function DeviceAccessCard({ onAvatarSelected }: DeviceAccessCardProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("front");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const cameraRef = useRef<CameraView | null>(null);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setIsCameraOpen(false);
        setIsCameraReady(false);
      };
    }, []),
  );

  const deviceModel = [Device.manufacturer, Device.modelName].filter(Boolean).join(" ");
  const operatingSystem = [Platform.OS.toUpperCase(), Device.osVersion].filter(Boolean).join(" ");
  const deviceKind = Platform.OS === "web"
    ? "Browser"
    : Device.isDevice
      ? "Perangkat fisik"
      : "Emulator / simulator";

  const openCamera = async () => {
    setErrorMessage(null);

    if (permission?.granted) {
      setIsCameraOpen(true);
      return;
    }

    if (!permission?.canAskAgain) {
      setErrorMessage("Izin kamera tidak tersedia. Periksa izin aplikasi di pengaturan perangkat.");
      return;
    }

    setIsBusy(true);
    try {
      const result = await requestPermission();
      if (result.granted) {
        setIsCameraReady(false);
        setIsCameraOpen(true);
      } else {
        setErrorMessage("Izin kamera belum diberikan.");
      }
    } catch (cause) {
      console.error("[DeviceAccess] Gagal meminta izin kamera:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal meminta izin kamera.");
    } finally {
      setIsBusy(false);
    }
  };

  const capturePhoto = async () => {
    const camera = cameraRef.current;
    if (!camera || !isCameraReady) return;

    setErrorMessage(null);
    setIsBusy(true);
    try {
      const photo = await camera.takePictureAsync({ quality: 0.8 });
      await onAvatarSelected(photo.uri, "camera.jpg", "image/jpeg");
      setIsCameraOpen(false);
      setIsCameraReady(false);
    } catch (cause) {
      console.error("[DeviceAccess] Gagal mengambil foto:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal mengambil foto.");
    } finally {
      setIsBusy(false);
    }
  };

  const pickPhotoFromLibrary = async () => {
    setErrorMessage(null);
    setIsBusy(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
        selectionLimit: 1,
      });
      if (result.canceled) return;

      const image = result.assets[0];
      await onAvatarSelected(image.uri, image.fileName, image.mimeType);
      setIsCameraOpen(false);
    } catch (cause) {
      console.error("[DeviceAccess] Gagal memilih foto profil:", cause);
      setErrorMessage(cause instanceof Error ? cause.message : "Gagal memilih foto dari galeri.");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <View style={styles.card}>
      <PillBadge label="FITUR PERANGKAT" tone="cream" />
      <Text style={styles.title}>Profil & Perangkat</Text>

      <View style={styles.infoList}>
        <DeviceInfo label="MODEL" value={deviceModel || "Tidak tersedia"} />
        <DeviceInfo label="SISTEM" value={operatingSystem || "Tidak tersedia"} />
        <DeviceInfo label="JENIS" value={deviceKind} />
      </View>

      <DottedDivider style={styles.divider} />
      <Text style={styles.sectionTitle}>Foto Profil</Text>
      <Text style={styles.description}>
        Ambil foto dengan kamera atau pilih dari galeri. Foto akan dipotong persegi dan ditampilkan sebagai avatar lingkaran.
      </Text>

      {isCameraOpen && permission?.granted ? (
        <View style={styles.cameraContainer}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
            onCameraReady={() => setIsCameraReady(true)}
            onMountError={({ message }) => {
              setIsCameraReady(false);
              setErrorMessage(message);
            }}
          />
          <View style={styles.cameraActions}>
            <ActionButton
              label={facing === "front" ? "KAMERA BELAKANG" : "KAMERA DEPAN"}
              onPress={() => {
                setIsCameraReady(false);
                setFacing((current) => current === "front" ? "back" : "front");
              }}
              disabled={isBusy}
              secondary
            />
            <ActionButton
              label={isBusy ? "MENGAMBIL FOTO..." : "AMBIL FOTO"}
              onPress={() => void capturePhoto()}
              disabled={!isCameraReady || isBusy}
            />
            <ActionButton
              label="TUTUP KAMERA"
              onPress={() => {
                setIsCameraOpen(false);
                setIsCameraReady(false);
                setErrorMessage(null);
              }}
              disabled={isBusy}
              secondary
            />
          </View>
        </View>
      ) : permission ? (
        <>
          {!permission.granted && !permission.canAskAgain ? (
            <Text style={styles.permissionNote}>
              Izin kamera telah ditolak. Aktifkan izin aplikasi melalui pengaturan perangkat.
            </Text>
          ) : null}
          <View style={styles.photoActions}>
            <ActionButton
              label={isBusy ? "MEMPROSES FOTO..." : "AMBIL FOTO BARU"}
              onPress={() => void openCamera()}
              disabled={isBusy || (!permission.granted && !permission.canAskAgain)}
            />
            <ActionButton
              label={isBusy ? "MEMPROSES FOTO..." : "PILIH DARI GALERI"}
              onPress={() => void pickPhotoFromLibrary()}
              disabled={isBusy}
              secondary
            />
          </View>
        </>
      ) : (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.teal} />
          <Text style={styles.loadingText}>Memeriksa izin kamera...</Text>
        </View>
      )}

      {errorMessage ? (
        <View style={styles.errorBox}>
          <Text accessibilityRole="alert" style={styles.error}>{errorMessage}</Text>
        </View>
      ) : null}
    </View>
  );
}

function DeviceInfo({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  disabled = false,
  secondary = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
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
  infoList: { gap: 10, marginTop: 14 },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    backgroundColor: colors.bgCardWhite,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },
  infoLabel: { color: colors.textSecondary, fontSize: 10, fontWeight: "900", letterSpacing: 0.8 },
  infoValue: { flex: 1, color: colors.textPrimary, fontSize: 12, fontWeight: "700", textAlign: "right" },
  divider: { marginVertical: 16 },
  sectionTitle: { color: colors.textPrimary, fontSize: 14, fontWeight: "900" },
  description: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 4, marginBottom: 14 },
  permissionNote: { color: colors.textSecondary, fontSize: 11, lineHeight: 16, marginBottom: 10 },
  cameraContainer: { overflow: "hidden", borderRadius: 20, borderWidth: 1.5, borderColor: colors.border },
  camera: { width: "100%", height: 240, backgroundColor: colors.bgCard2 },
  cameraActions: { gap: 8, padding: 12, backgroundColor: colors.bgCard2 },
  photoActions: { gap: 9 },
  button: {
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  secondaryButton: { borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.bgCardWhite },
  buttonText: { color: colors.espresso, fontSize: 11, fontWeight: "900", letterSpacing: 0.8 },
  secondaryButtonText: { color: colors.textPrimary },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.5 },
  loading: { minHeight: 44, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 },
  loadingText: { color: colors.textSecondary, fontSize: 12 },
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
