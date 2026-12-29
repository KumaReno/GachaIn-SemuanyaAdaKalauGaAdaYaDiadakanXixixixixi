import type { ImageSourcePropType } from "react-native";

export type Rarity = "SSR" | "SR" | "R";
export type BannerType = "cat" | "meme" | "food" | "mc";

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
  headerColor: string;
}

export const banners: Banner[] = [
  {
    id: "b1",
    type: "cat",
    title: "Cat Banner",
    subtitle: "Feline Gods Await You",
    headerColor: "#f59e0b",
  },
  {
    id: "b2",
    type: "meme",
    title: "Gokil Banner",
    subtitle: "Gokil Abis Bro",
    headerColor: "#8b5cf6",
  },
  {
    id: "b3",
    type: "food",
    title: "Food Banner",
    subtitle: "Legendary Culinary Arts",
    headerColor: "#ef4444",
  },
  {
    id: "b4",
    type: "mc",
    title: "MC Banner",
    subtitle: "Tokoh utama pilihanmu.",
    headerColor: "#3b82f6",
  },
];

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
    id: "c11",
    name: "Bakekok",
    rarity: "SR",
    banner: "cat",
    description: "Kucing berwajah datar dengan seruan 'Bakekok'.",
    imageUri: require("../../assets/images/Cat_Banner/Bakekok.jpg"),
  },
  {
    id: "c12",
    name: "Benarkah?",
    rarity: "R",
    banner: "cat",
    description: "Pertanyaan singkat dari kucing yang tampak tak percaya.",
    imageUri: require("../../assets/images/Cat_Banner/Benarkah.jpg"),
  },
  {
    id: "c13",
    name: "Cukurukuk",
    rarity: "R",
    banner: "cat",
    description: "Kucing dengan gaya duduk unik dan seruan 'Cukurukuk'.",
    imageUri: require("../../assets/images/Cat_Banner/Cukurukuk.jpg"),
  },
  {
    id: "c14",
    name: "Curiga",
    rarity: "R",
    banner: "cat",
    description: "Tatapan menyipit penuh kecurigaan.",
    imageUri: require("../../assets/images/Cat_Banner/Curiga.jpg"),
  },
  {
    id: "c15",
    name: "Hayoo",
    rarity: "R",
    banner: "cat",
    description: "Tunjukannya seolah bertanya, 'Hayoo, ketahuan ya?'.",
    imageUri: require("../../assets/images/Cat_Banner/Hayoo.jpg"),
  },
  {
    id: "c16",
    name: "Onde Mande",
    rarity: "SSR",
    banner: "cat",
    description: "Kucing bertopi unik yang berseru, 'Onde Mande!'.",
    imageUri: require("../../assets/images/Cat_Banner/OndeMande.jpg"),
  },
  {
    id: "c17",
    name: "Tengoklah Tuh Ha",
    rarity: "SR",
    banner: "cat",
    description: "Tunjukannya tegas: 'Tengoklah tuh ha!'.",
    imageUri: require("../../assets/images/Cat_Banner/TengoklahTuhHa.jpg"),
  },
  {
    id: "c18",
    name: "Yahaha",
    rarity: "R",
    banner: "cat",
    description: "Tawa kucing yang meledak tanpa aba-aba.",
    imageUri: require("../../assets/images/Cat_Banner/Yahaha.jpg"),
  },

  // GOKIL BANNER — 2 SSR, 3 SR, 12 R
  {
    id: "m1", name: "Gokil", rarity: "SSR", banner: "meme",
    description: "Ekspresi singa yang pas untuk sesuatu yang benar-benar gokil.",
    imageUri: require("../../assets/images/Meme_Banner/Gokil.jpg"),
  },
  {
    id: "m2", name: "Super Ultra Ultimate Gokil Pro Max", rarity: "SSR", banner: "meme",
    description: "Level kegokilan tertinggi, lengkap dengan pasukan singa.",
    imageUri: require("../../assets/images/Meme_Banner/SuperUltraUltimateGokilProMax.jpg"),
  },
  {
    id: "m3", name: "Super Gokil", rarity: "SR", banner: "meme",
    description: "Dua singa memastikan tingkat gokilnya naik berkali-kali lipat.",
    imageUri: require("../../assets/images/Meme_Banner/SuperGokil.jpg"),
  },
  {
    id: "m4", name: "Mega Gokil", rarity: "SR", banner: "meme",
    description: "Hiu yang muncul dengan energi mega gokil.",
    imageUri: require("../../assets/images/Meme_Banner/MegaGokil.jpg"),
  },
  {
    id: "m5", name: "Gilak Gokil Bukan Main", rarity: "SR", banner: "meme",
    description: "Kumpulan ekspresi untuk kegokilan yang bukan main.",
    imageUri: require("../../assets/images/Meme_Banner/GilakGokilBukanMain.jpg"),
  },
  {
    id: "m6", name: "Brutal", rarity: "R", banner: "meme",
    description: "Singa ini punya satu komentar: brutal.",
    imageUri: require("../../assets/images/Meme_Banner/Brutal.jpg"),
  },
  {
    id: "m7", name: "Duh Gokil", rarity: "R", banner: "meme",
    description: "Reaksi singkat saat melihat hal yang di luar dugaan.",
    imageUri: require("../../assets/images/Meme_Banner/DuhGokil.jpg"),
  },
  {
    id: "m8", name: "Edan", rarity: "R", banner: "meme",
    description: "Kalau sudah begini, komentarnya cuma: edan.",
    imageUri: require("../../assets/images/Meme_Banner/Edan.jpg"),
  },
  {
    id: "m9", name: "Gelo", rarity: "R", banner: "meme",
    description: "Buaya berdiri dengan gaya yang bikin geleng-geleng.",
    imageUri: require("../../assets/images/Meme_Banner/Gelo.jpg"),
  },
  {
    id: "m10", name: "Genteng", rarity: "R", banner: "meme",
    description: "Berteduh di bawah genteng sambil tetap bergaya.",
    imageUri: require("../../assets/images/Meme_Banner/Genteng.jpg"),
  },
  {
    id: "m11", name: "Gilak", rarity: "R", banner: "meme",
    description: "Ekspresi merah yang mewakili rasa tak percaya.",
    imageUri: require("../../assets/images/Meme_Banner/Gilak.jpg"),
  },
  {
    id: "m12", name: "Gokilnya Baru Datang", rarity: "R", banner: "meme",
    description: "Singa ini baru saja datang membawa kegokilan.",
    imageUri: require("../../assets/images/Meme_Banner/GokilNyaBaruDateng.jpg"),
  },
  {
    id: "m13", name: "Hitam", rarity: "R", banner: "meme",
    description: "Tatapan tajam dari sosok hitam penuh misteri.",
    imageUri: require("../../assets/images/Meme_Banner/Hitam.jpg"),
  },
  {
    id: "m14", name: "Mana Gokilnya Jir", rarity: "R", banner: "meme",
    description: "Pemandangan kosong dengan pertanyaan yang mewakili isi hati.",
    imageUri: require("../../assets/images/Meme_Banner/Mana Gokil Nya Jir.jpg"),
  },
  {
    id: "m15", name: "Orgil", rarity: "R", banner: "meme",
    description: "Tatapan harimau yang siap bikin suasana makin gokil.",
    imageUri: require("../../assets/images/Meme_Banner/Orgil.jpg"),
  },
  {
    id: "m16", name: "Super Ultra Gokil", rarity: "R", banner: "meme",
    description: "Kolase singa untuk kegokilan kelas super ultra.",
    imageUri: require("../../assets/images/Meme_Banner/SuperUltraGokil.jpg"),
  },
  {
    id: "m17", name: "Yareu", rarity: "R", banner: "meme",
    description: "Serigala dengan ekspresi khas: yareu.",
    imageUri: require("../../assets/images/Meme_Banner/Yareu.jpg"),
  },

  // ── FOOD BANNER ─────────────────────────────────────────
  {
    id: "f1",
    name: "Bakso Buaya",
    rarity: "SSR",
    banner: "food",
    description: "Bakso berbentuk buaya yang jadi hidangan paling langka di banner ini.",
    imageUri: require("../../assets/images/Food_Banner/Bakso_Buaya.jpg"),
  },
  {
    id: "f2",
    name: "Kucing Memasak",
    rarity: "SSR",
    banner: "food",
    description: "Koki kucing menyiapkan hidangan spesial dengan penuh keseriusan.",
    imageUri: require("../../assets/images/Food_Banner/Kucing_Memasak.jpg"),
  },
  {
    id: "f3",
    name: "Ice Cream Noodle",
    rarity: "SSR",
    banner: "food",
    description: "Mi dan es krim berpadu dalam sajian yang unik.",
    imageUri: require("../../assets/images/Food_Banner/Ice_Cream_Noodle.jpg"),
  },
  {
    id: "f4",
    name: "Ramen",
    rarity: "SR",
    banner: "food",
    description: "Semangkuk ramen hangat dengan kuah gurih.",
    imageUri: require("../../assets/images/Food_Banner/Ramen.jpg"),
  },
  {
    id: "f5",
    name: "Takoyaki",
    rarity: "SR",
    banner: "food",
    description: "Bola-bola takoyaki hangat dengan topping yang menggoda.",
    imageUri: require("../../assets/images/Food_Banner/Takoyaki.jpg"),
  },
  {
    id: "f6",
    name: "Tteokbokki",
    rarity: "SR",
    banner: "food",
    description: "Tteokbokki dengan saus pedas manis khas Korea.",
    imageUri: require("../../assets/images/Food_Banner/Tteokbokki.jpg"),
  },
  {
    id: "f7",
    name: "Instant Noodle",
    rarity: "R",
    banner: "food",
    description: "Mi instan sederhana yang selalu jadi andalan.",
    imageUri: require("../../assets/images/Food_Banner/Instant_Noodle.jpg"),
  },
  {
    id: "f8",
    name: "Katsudon",
    rarity: "R",
    banner: "food",
    description: "Nasi hangat dengan potongan katsudon yang gurih.",
    imageUri: require("../../assets/images/Food_Banner/Katsudon.jpg"),
  },
  {
    id: "f9",
    name: "Nasi Goreng",
    rarity: "R",
    banner: "food",
    description: "Nasi goreng rumahan dengan rasa yang akrab.",
    imageUri: require("../../assets/images/Food_Banner/Nasi Goreng.jpg"),
  },
  {
    id: "f10",
    name: "Okonomiyaki",
    rarity: "R",
    banner: "food",
    description: "Okonomiyaki gurih dengan beragam isian.",
    imageUri: require("../../assets/images/Food_Banner/Okonomiyaki.jpg"),
  },
  {
    id: "f11",
    name: "Pancake",
    rarity: "R",
    banner: "food",
    description: "Pancake lembut yang cocok untuk teman santai.",
    imageUri: require("../../assets/images/Food_Banner/Pancake.jpg"),
  },
  {
    id: "f12",
    name: "Pudding",
    rarity: "R",
    banner: "food",
    description: "Puding manis dengan tekstur lembut.",
    imageUri: require("../../assets/images/Food_Banner/Pudding.jpg"),
  },
  {
    id: "f13",
    name: "Taiyaki",
    rarity: "R",
    banner: "food",
    description: "Kue berbentuk ikan dengan isian manis.",
    imageUri: require("../../assets/images/Food_Banner/Taiyaki.jpg"),
  },
  {
    id: "f14",
    name: "Ayam Kecap",
    rarity: "R",
    banner: "food",
    description: "Potongan ayam berbumbu kecap dengan rasa gurih dan manis.",
    imageUri: require("../../assets/images/Food_Banner/Ayam_Kecap.jpg"),
  },
  {
    id: "f15",
    name: "Martabak",
    rarity: "R",
    banner: "food",
    description: "Martabak dengan isian dan topping yang bikin susah berhenti ngemil.",
    imageUri: require("../../assets/images/Food_Banner/Martabak.jpg"),
  },
  {
    id: "f16",
    name: "Nasi Padang",
    rarity: "R",
    banner: "food",
    description: "Seporsi nasi Padang lengkap dengan lauk dan kuah kaya rempah.",
    imageUri: require("../../assets/images/Food_Banner/Nasi_Padang.jpg"),
  },
  {
    id: "f17",
    name: "Rendang",
    rarity: "R",
    banner: "food",
    description: "Rendang berbumbu pekat yang dimasak sampai empuk dan meresap.",
    imageUri: require("../../assets/images/Food_Banner/Rendang.jpg"),
  },
  {
    id: "f18",
    name: "Sate",
    rarity: "R",
    banner: "food",
    description: "Sate panggang dengan aroma bakaran dan siraman bumbu.",
    imageUri: require("../../assets/images/Food_Banner/Sate.jpg"),
  },
  {
    id: "f19",
    name: "Soto",
    rarity: "R",
    banner: "food",
    description: "Semangkuk soto hangat dengan kuah gurih dan pelengkap segar.",
    imageUri: require("../../assets/images/Food_Banner/Soto.jpg"),
  },
  {
    id: "f20",
    name: "Telur Balado",
    rarity: "R",
    banner: "food",
    description: "Telur dengan balutan sambal balado pedas yang menggugah selera.",
    imageUri: require("../../assets/images/Food_Banner/Telur_Balado.jpg"),
  },
  {
    id: "f21",
    name: "Terang Bulan",
    rarity: "R",
    banner: "food",
    description: "Terang bulan tebal dengan isian manis di setiap potongnya.",
    imageUri: require("../../assets/images/Food_Banner/Terang_Bulan.jpg"),
  },
  {
    id: "mc1",
    name: "Ainz",
    rarity: "SSR",
    banner: "mc",
    description: "Penguasa Nazarick dengan sihir dan strategi tingkat tinggi.",
    imageUri: require("../../assets/images/MC_Banner/Ainz.jpg"),
  },
  {
    id: "mc2",
    name: "Light Yagami",
    rarity: "SSR",
    banner: "mc",
    description: "Siswa jenius yang menjalankan rencana besar dengan Death Note.",
    imageUri: require("../../assets/images/MC_Banner/Light_Yagami.jpg"),
  },
  {
    id: "mc3",
    name: "Ayanokoji",
    rarity: "SR",
    banner: "mc",
    description: "Sosok tenang yang selalu menyimpan strategi di balik layar.",
    imageUri: require("../../assets/images/MC_Banner/Ayanokoji.jpg"),
  },
  {
    id: "mc4",
    name: "Eren",
    rarity: "SR",
    banner: "mc",
    description: "Pejuang yang mengejar kebebasan dengan tekad yang tak tergoyahkan.",
    imageUri: require("../../assets/images/MC_Banner/Eren.jpg"),
  },
  {
    id: "mc5",
    name: "Lelouch",
    rarity: "SR",
    banner: "mc",
    description: "Pemimpin karismatik yang menyusun strategi untuk mengubah dunia.",
    imageUri: require("../../assets/images/MC_Banner/Lelouch.jpg"),
  },
  {
    id: "mc6",
    name: "Cid Kagenou",
    rarity: "R",
    banner: "mc",
    description: "Petualang yang menjalani fantasi sebagai penguasa bayangan.",
    imageUri: require("../../assets/images/MC_Banner/Cid_Kagenou.jpg"),
  },
  {
    id: "mc7",
    name: "Denji",
    rarity: "R",
    banner: "mc",
    description: "Pemburu iblis dengan mimpi sederhana dan kekuatan gergaji.",
    imageUri: require("../../assets/images/MC_Banner/Denji.jpg"),
  },
  {
    id: "mc8",
    name: "Ishigami Senku",
    rarity: "R",
    banner: "mc",
    description: "Ilmuwan muda yang mengandalkan pengetahuan untuk membangun peradaban.",
    imageUri: require("../../assets/images/MC_Banner/Ishigami_Senku.jpg"),
  },
  {
    id: "mc9",
    name: "Johan Libert",
    rarity: "R",
    banner: "mc",
    description: "Sosok misterius dengan kecerdasan dan pengaruh yang sulit ditebak.",
    imageUri: require("../../assets/images/MC_Banner/Johan_Libert.jpg"),
  },
  {
    id: "mc10",
    name: "Kamado Tanjiro",
    rarity: "R",
    banner: "mc",
    description: "Pembasmi iblis yang teguh melindungi keluarga dan teman-temannya.",
    imageUri: require("../../assets/images/MC_Banner/Kamado_Tanjiro.jpg"),
  },
  {
    id: "mc11",
    name: "Loid Forger",
    rarity: "R",
    banner: "mc",
    description: "Agen rahasia yang menjalankan misi sambil menjaga keluarga samaran.",
    imageUri: require("../../assets/images/MC_Banner/Loid_Forger.jpg"),
  },
  {
    id: "mc12",
    name: "Makoto Yuki",
    rarity: "R",
    banner: "mc",
    description: "Petualang yang menghadapi misteri malam bersama rekan satu timnya.",
    imageUri: require("../../assets/images/MC_Banner/Makoto_Yuki.jpg"),
  },
  {
    id: "mc13",
    name: "Midoriya",
    rarity: "R",
    banner: "mc",
    description: "Calon pahlawan yang terus berlatih untuk menolong siapa pun.",
    imageUri: require("../../assets/images/MC_Banner/Midoriya.jpg"),
  },
  {
    id: "mc14",
    name: "Naofumi Iwatani",
    rarity: "R",
    banner: "mc",
    description: "Pahlawan perisai yang bertahan dan berkembang di dunia baru.",
    imageUri: require("../../assets/images/MC_Banner/Naofumi_Iwatani.jpg"),
  },
  {
    id: "mc15",
    name: "Rimuru",
    rarity: "R",
    banner: "mc",
    description: "Pemimpin bangsa monster yang membangun negeri untuk semua.",
    imageUri: require("../../assets/images/MC_Banner/Rimuru.jpg"),
  },
  {
    id: "mc16",
    name: "Yuji Itadori",
    rarity: "R",
    banner: "mc",
    description: "Petarung berhati besar yang menghadapi kutukan demi menyelamatkan orang lain.",
    imageUri: require("../../assets/images/MC_Banner/Yuji_Itadori.jpg"),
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
