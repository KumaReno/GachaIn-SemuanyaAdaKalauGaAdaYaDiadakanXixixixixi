import type { ImageSourcePropType } from "react-native";

export type Rarity = "SSR" | "SR" | "R";
export type BannerType = "cat" | "meme" | "food";

export interface GachaItem {
  readonly id: string;
  name: string;
  rarity: Rarity;
  banner: BannerType;
  description: string;
  imageUri: ImageSourcePropType;
}

export interface Banner {
  readonly id: string;
  type: BannerType;
  title: string;
  subtitle: string;
  emoji: string;
  headerColor: string;
}

export const banners: Banner[] = [
  {
    id: "b1",
    type: "cat",
    title: "Cat Banner",
    subtitle: "Feline Gods Await You",
    emoji: "🐱",
    headerColor: "#f59e0b",
  },
  {
    id: "b2",
    type: "meme",
    title: "Meme Banner",
    subtitle: "Gokil Abis Bro",
    emoji: "😂",
    headerColor: "#8b5cf6",
  },
  {
    id: "b3",
    type: "food",
    title: "Food Banner",
    subtitle: "Legendary Culinary Arts",
    emoji: "🍜",
    headerColor: "#ef4444",
  },
];

// ============================================================
// GACHA ITEMS
// ============================================================
export const gachaItems: GachaItem[] = [

  // ── CAT BANNER ──────────────────────────────────────────
  {
    id: "c1",
    name: "Aku Juga Mw",
    rarity: "SSR",
    banner: "cat",
    description: "Ikut mau juga, apalagi kalau ada camilan",
    imageUri: require("../../assets/images/Cat_Banner/AkuJugaMw.jpg"),
  },
  {
    id: "c2",
    name: "Apa Coba",
    rarity: "SSR",
    banner: "cat",
    description: "Tatapan tajamnya bertanya, 'Apa coba?'",
    imageUri: require("../../assets/images/Cat_Banner/ApaCoba.jpg"),
  },
  {
    id: "c3",
    name: "Apasi Jir",
    rarity: "SR",
    banner: "cat",
    description: "Kucing hitam yang sudah lelah menghadapi semuanya",
    imageUri: require("../../assets/images/Cat_Banner/ApasiJir.jpg"),
  },
  {
    id: "c4",
    name: "Ga Logis",
    rarity: "SR",
    banner: "cat",
    description: "Ekspresinya pas saat mendengar sesuatu yang nggak masuk akal",
    imageUri: require("../../assets/images/Cat_Banner/GaLogis.jpg"),
  },
  {
    id: "c5",
    name: "Kerja Bagus",
    rarity: "SR",
    banner: "cat",
    description: "Jempol dulu, urusan nanti—kerja bagus!",
    imageUri: require("../../assets/images/Cat_Banner/KerjaBagus.jpg"),
  },
  {
    id: "c6",
    name: "Let Mi Ting",
    rarity: "R",
    banner: "cat",
    description: "Menatap jauh sambil bilang, 'Let mi ting…'",
    imageUri: require("../../assets/images/Cat_Banner/LetMiTing.jpg"),
  },
  {
    id: "c7",
    name: "Logis",
    rarity: "R",
    banner: "cat",
    description: "Tatapan serius sang ahli logika",
    imageUri: require("../../assets/images/Cat_Banner/Logis.jpg"),
  },
  {
    id: "c8",
    name: "OTW",
    rarity: "R",
    banner: "cat",
    description: "Jalannya sempoyongan, tapi katanya sedang OTW",
    imageUri: require("../../assets/images/Cat_Banner/OTW.jpg"),
  },
  {
    id: "c9",
    name: "Siapa Sangka",
    rarity: "R",
    banner: "cat",
    description: "Mata membulat penuh heran: siapa sangka?",
    imageUri: require("../../assets/images/Cat_Banner/SiapaSangka.jpg"),
  },
  {
    id: "c10",
    name: "Yare Yare",
    rarity: "R",
    banner: "cat",
    description: "Samurai kucing yang cuma bisa berkata, 'Yare yare…'",
    imageUri: require("../../assets/images/Cat_Banner/YareYare.jpg"),
  },

    {
    id: "m1",
    name: "Distracted Boyfriend",
    rarity: "SSR",
    banner: "meme",
    description: "Simbol pengkhianatan terbesar abad ini",
    imageUri: { uri: "https://picsum.photos/200/200?random=1" },
  },
  {
    id: "m2",
    name: "Drake Approves",
    rarity: "SSR",
    banner: "meme",
    description: "Hakim tertinggi selera manusia",
    imageUri: { uri: "https://picsum.photos/200/200?random=2" },
  },
  {
    id: "m3",
    name: "This is Fine Dog",
    rarity: "SR",
    banner: "meme",
    description: "Tetap tenang meski dunia terbakar",
    imageUri: { uri: "https://picsum.photos/200/200?random=3" },
  },
  {
    id: "m4",
    name: "Surprised Pikachu",
    rarity: "SR",
    banner: "meme",
    description: "Selalu kaget padahal udah ketebak",
    imageUri: { uri: "https://picsum.photos/200/200?random=4" },
  },
  {
    id: "m5",
    name: "Woman Yelling at Cat",
    rarity: "SR",
    banner: "meme",
    description: "Duo dinamis paling ikonik",
    imageUri: { uri: "https://picsum.photos/200/200?random=5" },
  },
  {
    id: "m6",
    name: "Trollface",
    rarity: "R",
    banner: "meme",
    description: "OG internet troll sejak 2008",
    imageUri: { uri: "https://picsum.photos/200/200?random=6" },
  },
  {
    id: "m7",
    name: "Doge",
    rarity: "R",
    banner: "meme",
    description: "Such wow. Very meme. Much old.",
    imageUri: { uri: "https://picsum.photos/200/200?random=7" },
  },
  {
    id: "m8",
    name: "Gigachad",
    rarity: "R",
    banner: "meme",
    description: "Pria dengan rahang paling kokoh",
    imageUri: { uri: "https://picsum.photos/200/200?random=8" },
  },
  {
    id: "m9",
    name: "Galaxy Brain",
    rarity: "R",
    banner: "meme",
    description: "Otaknya udah level alam semesta",
    imageUri: { uri: "https://picsum.photos/200/200?random=9" },
  },
  {
    id: "m10",
    name: "Math Lady",
    rarity: "R",
    banner: "meme",
    description: "Selalu bingung tapi tetap percaya diri",
    imageUri: { uri: "https://picsum.photos/200/200?random=10" },
  },

  // ── FOOD BANNER ─────────────────────────────────────────
  {
    id: "f1",
    name: "Golden Ramen",
    rarity: "SSR",
    banner: "food",
    description: "Ramen langka dengan kaldu 100 tahun",
    imageUri: { uri: "https://picsum.photos/200/200?random=11" },
  },
  {
    id: "f2",
    name: "Dragon Sushi",
    rarity: "SSR",
    banner: "food",
    description: "Sushi berbentuk naga yang bisa terbang",
    imageUri: { uri: "https://picsum.photos/200/200?random=12" },
  },
  {
    id: "f3",
    name: "Legendary Rendang",
    rarity: "SR",
    banner: "food",
    description: "Masakan terenak di galaksi Bima Sakti",
    imageUri: { uri: "https://picsum.photos/200/200?random=13" },
  },
  {
    id: "f4",
    name: "Holy Indomie",
    rarity: "SR",
    banner: "food",
    description: "Makanan suci para mahasiswa",
    imageUri: { uri: "https://picsum.photos/200/200?random=14" },
  },
  {
    id: "f5",
    name: "Mystic Boba",
    rarity: "SR",
    banner: "food",
    description: "Minuman dengan kekuatan gelembung misterius",
    imageUri: { uri: "https://picsum.photos/200/200?random=15" },
  },
  {
    id: "f6",
    name: "Warteg Nasi Campur",
    rarity: "R",
    banner: "food",
    description: "Sederhana tapi selalu bikin kangen",
    imageUri: { uri: "https://picsum.photos/200/200?random=16" },
  },
  {
    id: "f7",
    name: "Cireng Isi",
    rarity: "R",
    banner: "food",
    description: "Jajanan jalanan penuh kenangan",
    imageUri: { uri: "https://picsum.photos/200/200?random=17" },
  },
  {
    id: "f8",
    name: "Mie Ayam Biasa",
    rarity: "R",
    banner: "food",
    description: "Tidak ada yang istimewa, tapi selalu enak",
    imageUri: { uri: "https://picsum.photos/200/200?random=18" },
  },
  {
    id: "f9",
    name: "Gorengan Pinggir Jalan",
    rarity: "R",
    banner: "food",
    description: "Murah meriah, bahaya kolesterol",
    imageUri: { uri: "https://picsum.photos/200/200?random=19" },
  },
  {
    id: "f10",
    name: "Es Teh Manis",
    rarity: "R",
    banner: "food",
    description: "Minuman paling setia menemani makan siang",
    imageUri: { uri: "https://picsum.photos/200/200?random=20" },
  },
];



export const getItemsByBanner = (bannerType: BannerType): GachaItem[] => {
  return gachaItems.filter((item) => item.banner === bannerType);
};

export const getItemsByRarity = (rarity: Rarity): GachaItem[] => {
  return gachaItems.filter((item) => item.rarity === rarity);
};

export const countByRarity = (bannerType: BannerType, rarity: Rarity): number => {
  return gachaItems.filter(
    (item) => item.banner === bannerType && item.rarity === rarity
  ).length;
};
