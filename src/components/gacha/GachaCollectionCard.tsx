import { Image, StyleSheet, Text, View } from "react-native";
import type { GachaCollectionEntry } from "../../types/gachaCollection";
import { colors, rarityColors } from "../../constants/styles";

export function GachaCollectionCard({ entry }: { entry: GachaCollectionEntry }) {
  const rarity = rarityColors[entry.item.rarity];

  return (
    <View style={[styles.card, { borderColor: rarity.border, backgroundColor: rarity.bg }]}>
      <View style={styles.imageFrame}>
        <Image source={entry.item.imageUri} style={styles.image} />
      </View>
      <View style={styles.details}>
        <Text style={[styles.name, { color: rarity.text }]} numberOfLines={1}>{entry.item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{entry.item.description}</Text>
        <View style={styles.metaRow}>
          <View style={[styles.rarityPill, { backgroundColor: rarity.badge }]}>
            <Text style={[styles.rarityText, { color: rarity.badgeText }]}>{entry.item.rarity}</Text>
          </View>
          <Text style={styles.banner}>{entry.item.banner.toUpperCase()}</Text>
        </View>
      </View>
      <View style={[styles.copiesBadge, { backgroundColor: colors.bgCardWhite, borderColor: rarity.border }]}>
        <Text style={[styles.copiesText, { color: rarity.text }]}>×{entry.copies}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 92,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderWidth: 1.5,
    borderRadius: 20,
    marginBottom: 10,
  },
  imageFrame: {
    padding: 3,
    borderRadius: 16,
    backgroundColor: colors.bgCardWhite,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  image: {
    width: 62,
    height: 62,
    borderRadius: 12,
    backgroundColor: colors.bgCard2,
  },
  details: {
    flex: 1,
    paddingHorizontal: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: "800",
  },
  description: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  rarityPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  rarityText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
  banner: {
    color: colors.textSecondary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  copiesBadge: {
    minWidth: 40,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  copiesText: {
    fontSize: 11,
    fontWeight: "900",
  },
});
