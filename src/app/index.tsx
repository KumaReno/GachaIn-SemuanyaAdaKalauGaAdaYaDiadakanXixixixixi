import { View, Text, Image, ScrollView } from "react-native";
import {
  banners,
  gachaItems,
  getItemsByBanner,
  countByRarity,
  GachaItem,
  Banner,
} from "../constants/data";
import { styles, rarityColors, colors } from "../constants/styles";


const renderItemCard = (item: GachaItem) => {
  const rarity = rarityColors[item.rarity];

  return (
    <View
      key={item.id}
      style={[
        styles.itemCard,
        {
          backgroundColor: rarity.bg,       
          borderColor: rarity.border,
        },
      ]}
    >
      <Image
        source={item.imageUri}
        style={styles.itemImage}
      />

      {/* Info item */}
      <View style={styles.itemInfo}>
        <Text style={[styles.itemName, { color: rarity.text }]}>
          {item.name}
        </Text>
        <Text style={styles.itemDescription}>{item.description}</Text>

        {/* Badge rarity */}
        <View style={[styles.rarityBadge, { backgroundColor: rarity.badge }]}>
          <Text style={[styles.rarityBadgeText, { color: rarity.badgeText }]}>
            ✦ {item.rarity}
          </Text>
        </View>
      </View>
    </View>
  );
};

const renderBannerSection = (banner: Banner) => {
  const items = getItemsByBanner(banner.type);

  const ssrItems = items.filter((item) => item.rarity === "SSR");
  const srItems  = items.filter((item) => item.rarity === "SR");
  const rItems   = items.filter((item) => item.rarity === "R");

  return (
    <View key={banner.id}>

      <View
        style={[
          styles.bannerHeader,
          { borderLeftWidth: 3, borderLeftColor: banner.headerColor }, 
        ]}
      >
        <Text style={styles.bannerEmoji}>{banner.emoji}</Text>
        <Text style={styles.bannerTitle}>{banner.title.toUpperCase()}</Text>
        <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>

        <View style={styles.bannerStats}>
          <Text style={[styles.bannerStatText, { color: rarityColors.SSR.text }]}>
            SSR {countByRarity(banner.type, "SSR")}
          </Text>
          <Text style={{ color: "#2a2a2a" }}>|</Text>
          <Text style={[styles.bannerStatText, { color: rarityColors.SR.text }]}>
            SR {countByRarity(banner.type, "SR")}
          </Text>
          <Text style={{ color: "#2a2a2a" }}>|</Text>
          <Text style={[styles.bannerStatText, { color: rarityColors.R.text }]}>
            R {countByRarity(banner.type, "R")}
          </Text>
        </View>
      </View>

      <Text style={[styles.rarityLabel, { color: rarityColors.SSR.text }]}>
        ◆ SUPER SUPER RARE
      </Text>
      {ssrItems.map((item) => renderItemCard(item))}

      <Text style={[styles.rarityLabel, { color: rarityColors.SR.text }]}>
        ◆ SUPER RARE
      </Text>
      {srItems.map((item) => renderItemCard(item))}

      <Text style={[styles.rarityLabel, { color: rarityColors.R.text }]}>
        ◆ RARE
      </Text>
      {rItems.map((item) => renderItemCard(item))}

      <View style={styles.divider} />
    </View>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function Index() {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* ── App Header ── */}
        <View style={styles.appHeader}>
          <Text style={styles.appTitle}>GACHA VERSE</Text>
          <Text style={styles.appSubtitle}>
            {gachaItems.length} ITEMS  ·  {banners.length} BANNERS
          </Text>
        </View>

        {/* ── Render semua banner ── */}
        {banners.map((banner) => renderBannerSection(banner))}

      </ScrollView>
    </View>
  );
}
