import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let supabaseClient: SupabaseClient | null = null;

interface AuthStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}


const authStorage: AuthStorage = Platform.OS === "web"
  ? AsyncStorage
  : {
      async getItem(key) {
        const secureValue = await SecureStore.getItemAsync(key);
        if (secureValue !== null) return secureValue;


        const legacyValue = await AsyncStorage.getItem(key);
        if (legacyValue !== null) {
          await SecureStore.setItemAsync(key, legacyValue);
          await AsyncStorage.removeItem(key);
        }
        return legacyValue;
      },
      async setItem(key, value) {
        await SecureStore.setItemAsync(key, value);
        await AsyncStorage.removeItem(key);
      },
      async removeItem(key) {
        await SecureStore.deleteItemAsync(key);
        await AsyncStorage.removeItem(key);
      },
    };

export function getSupabaseClient(): SupabaseClient {
  const projectUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!projectUrl || !publishableKey) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY di .env.local.",
    );
  }

  if (!supabaseClient) {
    supabaseClient = createClient(projectUrl, publishableKey, {
      auth: {
        storage: authStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }

  return supabaseClient;
}
