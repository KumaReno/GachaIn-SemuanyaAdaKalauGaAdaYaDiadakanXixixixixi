import { Animated, Image, StyleSheet, Text, View } from "react-native";
import type { GachaHistoryEntry } from "../../utils/gacha";
import { colors, rarityColors } from "../../constants/styles";

interface GachaHistoryCardProps {
  entry: GachaHistoryEntry;
  animation: Animated.Value;
}

export function GachaHistoryCard({ entry, animation }: GachaHistoryCardProps) {
  const rarity = rarityColors[entry.item.rarity];
  const animatedStyle = {
    opacity: animation,
    transform: [
      { translateY: animation.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
      { scale: animation.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] }) },
    ],
  };

  return (
    <Animated.View style={[styles.card, { borderColor: rarity.border, backgroundColor: rarity.bg }, animatedStyle]}>
      <View style={styles.imageFrame}>
        <Image source={entry.item.imageUri} style={styles.image} />
      </View>
      <View style={styles.details}>
        <Text style={[styles.name, { color: rarity.text }]} numberOfLines={1}>{entry.item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{entry.item.description}</Text>
        <Text style={styles.pullNumber}>TARIKAN #{entry.pullNumber}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: rarity.badge }]}>
        <Text style={[styles.badgeText, { color: rarity.badgeText }]}>{entry.item.rarity}</Text>
      </View>
    </Animated.View>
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
  pullNumber: {
    color: colors.textSecondary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.9,
    marginTop: 6,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
});
