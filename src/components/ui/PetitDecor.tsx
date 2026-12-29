import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { colors } from "../../constants/styles";

const STAR_POINTS: { top: number; left?: `${number}%`; right?: `${number}%`; size: number; opacity: number; gold?: boolean }[] = [
  { top: 14, left: "8%", size: 5, opacity: 0.75, gold: true },
  { top: 28, left: "22%", size: 3, opacity: 0.55 },
  { top: 18, right: "18%", size: 6, opacity: 0.85, gold: true },
  { top: 44, right: "8%", size: 3, opacity: 0.6 },
  { top: 68, left: "12%", size: 4, opacity: 0.5 },
  { top: 82, right: "26%", size: 4, opacity: 0.7, gold: true },
  { top: 96, left: "34%", size: 3, opacity: 0.45 },
  { top: 56, right: "38%", size: 2.5, opacity: 0.5 },
];

export function StarfieldDecor({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, decorStyles.container, style]}>
      <View style={decorStyles.planetGlow} />
      <View style={decorStyles.planetRing} />
      {STAR_POINTS.map((star, index) => (
        <View
          key={index}
          style={[
            decorStyles.starDot,
            {
              top: star.top,
              left: star.left,
              right: star.right,
              width: star.size,
              height: star.size,
              borderRadius: star.size / 2,
              opacity: star.opacity,
              backgroundColor: star.gold ? colors.accent : "#FFFDF4",
            },
          ]}
        />
      ))}
    </View>
  );
}

export function CloudEdge() {
  return (
    <View pointerEvents="none" style={decorStyles.cloudRow}>
      <View style={[decorStyles.cloudPuff, decorStyles.cloudLeft]} />
      <View style={[decorStyles.cloudPuff, decorStyles.cloudMid]} />
      <View style={[decorStyles.cloudPuff, decorStyles.cloudRight]} />
    </View>
  );
}

export function DottedDivider({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[decorStyles.dottedRow, style]}>
      <View style={decorStyles.dotCap} />
      <View style={decorStyles.dottedLine} />
      <View style={decorStyles.dotCap} />
    </View>
  );
}

export function PillBadge({
  label,
  tone = "teal",
  style,
}: {
  label: string;
  tone?: "teal" | "gold" | "cream" | "night";
  style?: StyleProp<ViewStyle>;
}) {
  const palette = {
    teal: { bg: colors.teal, text: "#FFFDF7" },
    gold: { bg: colors.accent, text: colors.espresso },
    cream: { bg: colors.bgCard2, text: colors.espresso },
    night: { bg: "#FFFFFF24", text: colors.textOnNight },
  }[tone];

  return (
    <View style={[decorStyles.pill, { backgroundColor: palette.bg }, style]}>
      <Text style={[decorStyles.pillText, { color: palette.text }]}>{label}</Text>
    </View>
  );
}

const decorStyles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  planetGlow: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    right: -36,
    top: -36,
    backgroundColor: "#FFFFFF12",
  },
  planetRing: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    left: -26,
    bottom: -24,
    borderWidth: 1.5,
    borderColor: "#FFFFFF18",
  },
  starDot: {
    position: "absolute",
  },
  cloudRow: {
    position: "absolute",
    left: -12,
    right: -12,
    bottom: -16,
    height: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  cloudPuff: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
  },
  cloudLeft: {
    width: "42%",
    height: 24,
  },
  cloudMid: {
    width: "34%",
    height: 18,
    opacity: 0.92,
  },
  cloudRight: {
    width: "38%",
    height: 26,
  },
  dottedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginVertical: 14,
  },
  dotCap: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.border,
  },
  dottedLine: {
    flex: 1,
    height: 1,
    borderBottomWidth: 1.5,
    borderStyle: "dotted",
    borderColor: colors.border,
  },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
});
