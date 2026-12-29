import AsyncStorage from "@react-native-async-storage/async-storage";
import { gachaItems } from "../constants/data";
import { getSupabaseClient } from "./supabaseClient";
import type {
  GachaCollectionEntry,
  GachaCollectionRecord,
  PendingGachaCollectionItem,
} from "../types/gachaCollection";

const COLLECTION_ENDPOINT = "/rest/v1/gacha_collection";
const PENDING_COLLECTION_STORAGE_KEY = "gacha-collection-pending-v1";

function getPendingCollectionStorageKey(userId: string): string {
  return `${PENDING_COLLECTION_STORAGE_KEY}:${userId}`;
}

function toError(cause: unknown): Error {
  return cause instanceof Error ? cause : new Error("Terjadi kesalahan jaringan yang tidak diketahui.");
}

function executeRequest(url: string, init: RequestInit): Promise<Response> {
  return new Promise((resolve, reject) => {
    fetch(url, init)
      .then(resolve)
      .catch((cause: unknown) => reject(toError(cause)));
  });
}

async function getAccessToken(): Promise<{
  projectUrl: string;
  apiKey: string;
  accessToken: string;
}> {
  const client = getSupabaseClient();
  const projectUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
  const apiKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw new Error(`Gagal membaca sesi akun: ${sessionError.message}`);

  const session = sessionData.session;
  if (!session) {
    throw new Error("Sesi akun belum tersedia. Masuk kembali sebelum membuka koleksi.");
  }
  if (session.user.is_anonymous) {
    throw new Error("Koleksi permanen memerlukan akun email. Masuk untuk melanjutkan.");
  }

  return { projectUrl: projectUrl.replace(/\/+$/, ""), apiKey, accessToken: session.access_token };
}

async function requestCollection<T>(
  method: "GET" | "POST",
  query: string,
  body?: object[],
  prefer = "return=minimal",
): Promise<T> {
  const { projectUrl, apiKey, accessToken } = await getAccessToken();
  const response = await executeRequest(`${projectUrl}${COLLECTION_ENDPOINT}${query}`, {
    method,
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Prefer: prefer,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const responseText = await response.text();
    throw new Error(`API koleksi gagal (HTTP ${response.status}): ${responseText || response.statusText}`);
  }

  if (method === "GET") return (await response.json()) as T;
  return undefined as T;
}

function isCollectionRecord(value: unknown): value is GachaCollectionRecord {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.item_id === "string" && typeof record.obtained_at === "string";
}

function groupCollectionRecords(records: GachaCollectionRecord[]): GachaCollectionEntry[] {
  const itemById = new Map(gachaItems.map((item) => [item.id, item]));
  const entriesById = new Map<string, GachaCollectionEntry>();

  for (const record of records) {
    const item = itemById.get(record.item_id);
    if (!item) {
      console.warn(`[GachaCollection] Item ID tidak ditemukan di katalog lokal: ${record.item_id}`);
      continue;
    }

    const existingEntry = entriesById.get(record.item_id);
    if (existingEntry) {
      existingEntry.copies += 1;
    } else {
      entriesById.set(record.item_id, {
        item,
        copies: 1,
        latestObtainedAt: record.obtained_at,
      });
    }
  }

  return [...entriesById.values()];
}

export async function loadGachaCollection(): Promise<GachaCollectionEntry[]> {
  const records = await requestCollection<unknown>("GET", "?select=item_id,obtained_at&order=obtained_at.desc");
  if (!Array.isArray(records) || !records.every(isCollectionRecord)) {
    throw new Error("Format data koleksi dari API tidak sesuai.");
  }

  return groupCollectionRecords(records);
}

function isPendingGachaCollectionItem(value: unknown): value is PendingGachaCollectionItem {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.entryId === "string" && typeof record.itemId === "string";
}

export async function loadPendingGachaCollectionItems(
  userId: string,
): Promise<PendingGachaCollectionItem[]> {
  const serializedItems = await AsyncStorage.getItem(getPendingCollectionStorageKey(userId));
  if (!serializedItems) return [];

  let parsedItems: unknown;
  try {
    parsedItems = JSON.parse(serializedItems);
  } catch {
    console.warn("[GachaCollection] Antrean lokal rusak; antrean akun dibersihkan.");
    await AsyncStorage.removeItem(getPendingCollectionStorageKey(userId));
    return [];
  }

  if (!Array.isArray(parsedItems)) {
    console.warn("[GachaCollection] Format antrean lokal tidak valid; antrean akun dibersihkan.");
    await AsyncStorage.removeItem(getPendingCollectionStorageKey(userId));
    return [];
  }

  const validItems = parsedItems.filter(isPendingGachaCollectionItem);
  if (validItems.length !== parsedItems.length) {
    console.warn("[GachaCollection] Entri antrean lokal yang rusak dibuang.");
    await storePendingGachaCollectionItems(userId, validItems);
  }

  return validItems;
}

export async function storePendingGachaCollectionItems(
  userId: string,
  items: PendingGachaCollectionItem[],
): Promise<void> {
  const storageKey = getPendingCollectionStorageKey(userId);
  if (items.length === 0) {
    await AsyncStorage.removeItem(storageKey);
    return;
  }

  await AsyncStorage.setItem(storageKey, JSON.stringify(items));
}

export async function syncGachaCollectionItems(
  items: PendingGachaCollectionItem[],
): Promise<void> {
  if (items.length === 0) return;

  await requestCollection<void>(
    "POST",
    "?on_conflict=user_id,entry_id",
    items.map((item) => ({ entry_id: item.entryId, item_id: item.itemId })),
    "resolution=merge-duplicates,return=minimal,missing=default",
  );
}
