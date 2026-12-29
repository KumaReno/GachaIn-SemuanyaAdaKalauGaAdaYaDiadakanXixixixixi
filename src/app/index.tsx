import { useState } from "react";
import { router } from "expo-router";
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CloudEdge, DottedDivider, PillBadge, StarfieldDecor } from "../components/ui/PetitDecor";
import { banners, gachaItems, getItemsByBanner, countByRarity } from "../constants/data";
import type { Banner, BannerType, GachaItem, Rarity } from "../constants/data";
import { colors, rarityColors, styles } from "../constants/styles";

const raritySections: { rarity: Rarity; label: string }[] = [
  { rarity: "SSR", label: "SUPER SUPER RARE" },
  { rarity: "SR", label: "SUPER RARE" },
  { rarity: "R", label: "RARE" },
];

type RarityFilter = "ALL" | Rarity;

const filterTabs: { key: RarityFilter; label: string }[] = [
  { key: "ALL", label: "Semua" },
  { key: "SSR", label: "SSR" },
  { key: "SR", label: "SR" },
  { key: "R", label: "R" },
];

const bannerBackdrop: Record<BannerType, { sky: string; accent: string }> = {
  cat: { sky: "#21467E", accent: "#F6CF50" },
  meme: { sky: "#383276", accent: "#DEC9FC" },
  food: { sky: "#2B5B6C", accent: "#F49D78" },
  mc: { sky: "#263C62", accent: "#8BC6A5" },
};

const routeByBanner: Record<BannerType, "/gacha/cat" | "/gacha/gokil" | "/gacha/food" | "/gacha/mc"> = {
  cat: "/gacha/cat",
  meme: "/gacha/gokil",
  food: "/gacha/food",
  mc: "/gacha/mc",
};

function ItemCard({ item }: { item: GachaItem }) {
  const rarity = rarityColors[item.rarity];
  return (
    <View style={[styles.itemCard, { backgroundColor: rarity.bg, borderColor: rarity.border }]}>
      <View style={styles.itemImageFrame}>
        <Image source={item.imageUri} style={styles.itemImage} />
      </View>
      <View style={styles.itemInfo}>
        <Text style={[styles.itemName, { color: rarity.text }]} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.itemDescription} numberOfLines={2}>{item.description}</Text>
        <View style={[styles.rarityBadge, { backgroundColor: rarity.badge }]}>
          <Text style={[styles.rarityBadgeText, { color: rarity.badgeText }]}>{item.rarity}</Text>
        </View>
      </View>
    </View>
  );
}

function BannerCard({
  banner,
  onPreview,
  onGacha,
}: {
  banner: Banner;
  onPreview: () => void;
  onGacha: () => void;
}) {
  const bannerItems = getItemsByBanner(banner.type);
  const previewItem = bannerItems.find((item) => item.rarity === "SSR") ?? bannerItems[0];
  const bannerIndex = banner.id.replace(/\D/g, "").padStart(2, "0");
  const theme = bannerBackdrop[banner.type];

  return (
    <Pressable
      onPress={onPreview}
      accessibilityRole="button"
      accessibilityLabel={`Lihat item ${banner.title}`}
      style={({ pressed }) => [homeStyles.bannerCard, pressed && homeStyles.cardPressed]}
    >
      <View style={[homeStyles.bannerVisual, { backgroundColor: theme.sky }]}>
        <StarfieldDecor />
        <View style={[homeStyles.bannerOrb, { backgroundColor: `${theme.accent}2E` }]} />

        <View style={homeStyles.bannerCopy}>
          <View style={homeStyles.bannerEyebrow}>
            <PillBadge label={`PLANET ${bannerIndex}`} tone="night" />
          </View>
          <Text style={homeStyles.bannerTitle} numberOfLines={2}>{banner.title}</Text>
          <Text style={homeStyles.bannerSubtitle} numberOfLines={2}>{banner.subtitle}</Text>
        </View>

        {previewItem ? (
          <View style={homeStyles.previewFrame}>
            <Image
              source={previewItem.imageUri}
              style={homeStyles.bannerPreview}
              accessibilityLabel={`Pratinjau item ${previewItem.name}`}
            />
          </View>
        ) : null}
      </View>

      <View style={homeStyles.bannerBody}>
        <View style={homeStyles.bannerStats}>
          <View style={[homeStyles.statChip, { backgroundColor: rarityColors.SSR.bg, borderColor: rarityColors.SSR.border }]}>
            <Text style={[homeStyles.statChipText, { color: rarityColors.SSR.text }]}>
              SSR {countByRarity(banner.type, "SSR")}
            </Text>
          </View>
          <View style={[homeStyles.statChip, { backgroundColor: rarityColors.SR.bg, borderColor: rarityColors.SR.border }]}>
            <Text style={[homeStyles.statChipText, { color: rarityColors.SR.text }]}>
              SR {countByRarity(banner.type, "SR")}
            </Text>
          </View>
          <View style={[homeStyles.statChip, { backgroundColor: rarityColors.R.bg, borderColor: rarityColors.R.border }]}>
            <Text style={[homeStyles.statChipText, { color: rarityColors.R.text }]}>
              R {countByRarity(banner.type, "R")}
            </Text>
          </View>
        </View>

        <DottedDivider style={homeStyles.cardDivider} />

        <View style={homeStyles.cardActions}>
          <Pressable
            onPress={onPreview}
            accessibilityRole="button"
            style={({ pressed }) => [homeStyles.previewButton, pressed && homeStyles.pressed]}
          >
            <Text style={homeStyles.previewButtonText}>Lihat Item ({bannerItems.length})</Text>
          </Pressable>
          <Pressable
            onPress={onGacha}
            accessibilityRole="button"
            style={({ pressed }) => [homeStyles.gachaPillButton, pressed && homeStyles.pressed]}
          >
            <Text style={homeStyles.gachaPillText}>Mulai Gacha</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

export default function Index() {
  const insets = useSafeAreaInsets();
  const [selectedBanner, setSelectedBanner] = useState<Banner | null>(null);
  const [rarityFilter, setRarityFilter] = useState<RarityFilter>("ALL");

  const selectedItems = selectedBanner ? getItemsByBanner(selectedBanner.type) : [];
  const visibleSections = rarityFilter === "ALL"
    ? raritySections
    : raritySections.filter((section) => section.rarity === rarityFilter);

  const openPreview = (banner: Banner) => {
    setRarityFilter("ALL");
    setSelectedBanner(banner);
  };

  const closePopup = () => setSelectedBanner(null);

  const openGacha = (banner?: Banner | null) => {
    const target = banner ?? selectedBanner;
    if (!target) return;
    closePopup();
    router.push(routeByBanner[target.type]);
  };

  return (
    <View style={styles.screen}>
      {/* Cozy Espresso Top Navigation Bar */}
      <View style={[homeStyles.topBar, { paddingTop: insets.top + 10 }]}>
        <View style={homeStyles.brandRow}>
          <View style={homeStyles.brandBadge}>
            <Text style={homeStyles.brandMark}>GV</Text>
          </View>
          <View>
            <Text style={homeStyles.brandTitle}>GACHA VERSE</Text>
            <Text style={homeStyles.brandSub}>Cozy Planet Collection</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/account")}
          style={({ pressed }) => [homeStyles.accountPill, pressed && homeStyles.pressed]}
        >
          <Text style={homeStyles.accountPillText}>Akun  ›</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Starry Night Hero Welcome */}
        <View style={homeStyles.heroNight}>
          <StarfieldDecor />
          <PillBadge label="JELAJAHI PLANET" tone="gold" />
          <Text style={homeStyles.heroTitle}>Temukan Koleksi Favoritmu</Text>
          <Text style={homeStyles.heroDesc}>
            Pilih planet banner di bawah untuk melihat daftar item atau langsung mulai gacha.
          </Text>
          <View style={homeStyles.heroMetaRow}>
            <View style={homeStyles.heroStatPill}>
              <Text style={homeStyles.heroStatText}>{banners.length} Planet Banner</Text>
            </View>
            <View style={homeStyles.heroStatPill}>
              <Text style={homeStyles.heroStatText}>{gachaItems.length} Total Item</Text>
            </View>
          </View>
          <CloudEdge />
        </View>

        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Daftar Banner</Text>
          <Text style={homeStyles.sectionHint}>Ketuk kartu untuk pratinjau item</Text>
        </View>

        {banners.map((banner) => (
          <BannerCard
            key={banner.id}
            banner={banner}
            onPreview={() => openPreview(banner)}
            onGacha={() => openGacha(banner)}
          />
        ))}
      </ScrollView>

      <Modal visible={selectedBanner !== null} transparent animationType="fade" onRequestClose={closePopup}>
        <View style={popup.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closePopup} accessibilityLabel="Tutup popup" />
          <View style={popup.panel}>
            <View style={popup.heading}>
              <View style={popup.headingText}>
                <Text style={popup.title} numberOfLines={1}>{selectedBanner?.title}</Text>
                <Text style={popup.subtitle}>{selectedItems.length} item tersedia di banner ini</Text>
              </View>
              <Pressable
                onPress={closePopup}
                style={({ pressed }) => [popup.closeButton, pressed && homeStyles.pressed]}
                accessibilityRole="button"
                accessibilityLabel="Tutup"
              >
                <Text style={popup.closeText}>TUTUP</Text>
              </Pressable>
            </View>

            {/* Petit Planet Pill Filter Tabs */}
            <View style={popup.filterRow}>
              {filterTabs.map((tab) => {
                const isActive = rarityFilter === tab.key;
                return (
                  <Pressable
                    key={tab.key}
                    onPress={() => setRarityFilter(tab.key)}
                    accessibilityRole="button"
                    style={[popup.filterTab, isActive && popup.filterTabActive]}
                  >
                    <Text style={[popup.filterTabText, isActive && popup.filterTabTextActive]}>
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <ScrollView style={popup.listViewport} contentContainerStyle={popup.list} showsVerticalScrollIndicator={false}>
              {visibleSections.map(({ rarity, label }) => {
                const items = selectedItems.filter((item) => item.rarity === rarity);
                if (items.length === 0) return null;
                return (
                  <View key={rarity}>
                    <Text style={[styles.rarityLabel, popup.sectionLabel, { color: rarityColors[rarity].text }]}>
                      {label} ({items.length})
                    </Text>
                    {items.map((item) => <ItemCard key={item.id} item={item} />)}
                  </View>
                );
              })}
            </ScrollView>

            <View style={popup.footer}>
              <Pressable
                onPress={() => openGacha(selectedBanner)}
                style={({ pressed }) => [popup.gachaButton, pressed && homeStyles.pressed]}
                accessibilityRole="button"
              >
                <Text style={popup.gachaButtonText}>
                  GACHA {selectedBanner?.title.toUpperCase()}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const homeStyles = StyleSheet.create({
  topBar: {
    backgroundColor: colors.espresso,
    paddingHorizontal: 18,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  brandBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  brandMark: {
    color: colors.espresso,
    fontSize: 18,
    fontWeight: "900",
  },
  brandTitle: {
    color: colors.textOnNight,
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 1.4,
  },
  brandSub: {
    color: "#CFC5B4",
    fontSize: 10,
    fontWeight: "600",
    marginTop: 1,
  },
  accountPill: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  accountPillText: {
    color: colors.espresso,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  heroNight: {
    backgroundColor: colors.nightTop,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 38,
    position: "relative",
    overflow: "hidden",
  },
  heroTitle: {
    color: colors.textOnNight,
    fontSize: 23,
    fontWeight: "900",
    marginTop: 12,
    letterSpacing: 0.3,
  },
  heroDesc: {
    color: colors.textNightMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  heroMetaRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
  },
  heroStatPill: {
    backgroundColor: "#FFFFFF1A",
    borderWidth: 1,
    borderColor: "#FFFFFF2E",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  heroStatText: {
    color: colors.textOnNight,
    fontSize: 11,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    marginTop: 18,
    marginBottom: 6,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "900",
  },
  sectionHint: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: "600",
  },
  bannerCard: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: colors.bgCardWhite,
    backgroundColor: colors.bgCard,
    overflow: "hidden",
    shadowColor: colors.espresso,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  bannerVisual: {
    minHeight: 158,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    overflow: "hidden",
  },
  bannerOrb: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    right: -24,
    bottom: -44,
  },
  bannerCopy: {
    flex: 1,
    paddingRight: 12,
    zIndex: 2,
  },
  bannerEyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  bannerTitle: {
    color: colors.textOnNight,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 10,
    letterSpacing: 0.3,
  },
  bannerSubtitle: {
    color: colors.textNightMuted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  previewFrame: {
    width: 104,
    height: 104,
    borderRadius: 22,
    padding: 4,
    backgroundColor: colors.bgCardWhite,
    transform: [{ rotate: "3deg" }],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 2,
  },
  bannerPreview: {
    width: "100%",
    height: "100%",
    borderRadius: 18,
    backgroundColor: colors.bgCard2,
  },
  bannerBody: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    backgroundColor: colors.bgCard,
  },
  bannerStats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  statChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  statChipText: {
    fontSize: 11,
    fontWeight: "800",
  },
  cardDivider: {
    marginVertical: 12,
  },
  cardActions: {
    flexDirection: "row",
    gap: 10,
  },
  previewButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.bgCard2,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  previewButtonText: {
    color: colors.espresso,
    fontSize: 12,
    fontWeight: "800",
  },
  gachaPillButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 999,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  gachaPillText: {
    color: colors.espresso,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.97 }],
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
  },
});

const popup = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#14223B9E",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 28,
  },
  panel: {
    width: "100%",
    height: "88%",
    backgroundColor: colors.bgCard,
    borderWidth: 2,
    borderColor: colors.bgCardWhite,
    borderRadius: 28,
    overflow: "hidden",
  },
  heading: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: colors.bgCardWhite,
    borderBottomWidth: 1,
    borderColor: colors.borderLight,
  },
  headingText: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
    flexShrink: 1,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 3,
    fontWeight: "600",
  },
  closeButton: {
    minWidth: 52,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bgCard2,
  },
  closeText: {
    color: colors.espresso,
    fontSize: 9,
    fontWeight: "900",
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.bgCard,
    borderBottomWidth: 1,
    borderColor: colors.borderLight,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: colors.bgCard2,
  },
  filterTabActive: {
    backgroundColor: colors.accent,
  },
  filterTabText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: "800",
  },
  filterTabTextActive: {
    color: colors.espresso,
  },
  listViewport: {
    flex: 1,
  },
  list: {
    paddingTop: 4,
    paddingBottom: 18,
  },
  sectionLabel: {
    marginTop: 12,
  },
  footer: {
    padding: 14,
    backgroundColor: colors.bgCardWhite,
    borderTopWidth: 1,
    borderColor: colors.borderLight,
  },
  gachaButton: {
    minHeight: 50,
    borderRadius: 999,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  gachaButtonText: {
    color: colors.espresso,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1,
  },
});
