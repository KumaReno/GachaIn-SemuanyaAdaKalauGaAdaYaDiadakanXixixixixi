import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import { Platform } from "react-native";

const AVATAR_KEY_PREFIX = "gacha-profile-avatar:";

function getAvatarKey(userId: string): string {
  return `${AVATAR_KEY_PREFIX}${userId}`;
}

function getImageExtension(uri: string, fileName?: string | null, mimeType?: string | null): string {
  const hintedName = fileName || uri.split(/[?#]/, 1)[0];
  const extension = hintedName.match(/\.([a-zA-Z0-9]+)$/)?.[1]?.toLowerCase();
  if (extension && ["jpg", "jpeg", "png", "webp", "heic", "heif"].includes(extension)) {
    return extension;
  }

  if (mimeType === "image/png") return "png";
  if (mimeType === "image/webp") return "webp";
  if (mimeType === "image/heic") return "heic";
  if (mimeType === "image/heif") return "heif";
  return "jpg";
}

export async function loadProfileAvatar(userId: string): Promise<string | null> {
  const storedUri = await AsyncStorage.getItem(getAvatarKey(userId));
  if (!storedUri) return null;
  if (Platform.OS === "web") return storedUri;

  const fileInfo = await FileSystem.getInfoAsync(storedUri);
  return fileInfo.exists ? storedUri : null;
}

export async function saveProfileAvatar(
  userId: string,
  sourceUri: string,
  fileName?: string | null,
  mimeType?: string | null,
): Promise<string> {
  const key = getAvatarKey(userId);
  const previousUri = await AsyncStorage.getItem(key);

  if (Platform.OS === "web") {
    await AsyncStorage.setItem(key, sourceUri);
    return sourceUri;
  }

  const documentDirectory = FileSystem.documentDirectory;
  if (!documentDirectory) {
    throw new Error("Penyimpanan foto lokal belum tersedia. Pasang development build GachaApp terbaru lalu coba lagi.");
  }

  const safeUserId = userId.replace(/[^a-zA-Z0-9_-]/g, "_");
  const extension = getImageExtension(sourceUri, fileName, mimeType);
  const destinationUri = `${documentDirectory}profile-avatar-${safeUserId}-${Date.now()}.${extension}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destinationUri });
  await AsyncStorage.setItem(key, destinationUri);

  if (previousUri?.startsWith(documentDirectory)) {
    try {
      const previousFile = await FileSystem.getInfoAsync(previousUri);
      if (previousFile.exists) await FileSystem.deleteAsync(previousUri);
    } catch (cause) {
      console.warn("[ProfileAvatar] Foto profil lama tidak dapat dihapus:", cause);
    }
  }

  return destinationUri;
}
