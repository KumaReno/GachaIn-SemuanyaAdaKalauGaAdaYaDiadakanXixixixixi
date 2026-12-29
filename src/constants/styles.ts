import { StyleSheet } from "react-native";

export const colors = {
  // Warm parchment / storybook cream surfaces (Petit Planet Day)
  bg: "#F3EEDF",
  bgWarm: "#EAE2CC",
  bgCard: "#FAF6EA",
  bgCard2: "#EFE8D5",
  bgCardWhite: "#FFFDF7",

  // Dark espresso / cocoa header & primary ink
  espresso: "#2E2722",
  espressoSoft: "#4A3F37",

  // Starry cosmic night sky (Petit Planet Night)
  nightTop: "#162B56",
  nightMid: "#264B8C",
  nightSoft: "#3B6CB0",

  // Signature accents
  accent: "#F6CF50",
  accentSoft: "#FCE89C",
  accentDark: "#D6A324",
  teal: "#457D89",
  tealSoft: "#E1F0F2",
  meadow: "#8BC6A5",
  meadowSoft: "#E5F5EC",
  coral: "#E47B56",
  coralSoft: "#FBEBE4",

  // Text & borders
  textPrimary: "#2E2722",
  textSecondary: "#7A6F62",
  textOnNight: "#FFF9E8",
  textNightMuted: "#C5D7F2",
  border: "#DED4BA",
  borderLight: "#F0E9D6",
  borderAccent: "#D6A324",

  // Semantic feedback
  successBg: "#E4F4EA",
  successBorder: "#78B892",
  successText: "#1E5938",
  errorBg: "#FCECE8",
  errorBorder: "#DF8A79",
  errorText: "#8C2D1E",
  warningBg: "#FFF5D6",
  warningBorder: "#E0B446",
  warningText: "#6E4A00",
};

export const rarityColors = {
  SSR: {
    bg: "#FFF6D6",
    border: "#E5B437",
    text: "#6E4A00",
    badge: "#F6CF50",
    badgeText: "#2E2722",
    glow: "#F6CF5040",
  },
  SR: {
    bg: "#F4EEFF",
    border: "#AB86DE",
    text: "#523280",
    badge: "#DEC9FC",
    badgeText: "#2E1C47",
    glow: "#AB86DE40",
  },
  R: {
    bg: "#E7F4F7",
    border: "#68B2C4",
    text: "#1F5766",
    badge: "#BCE5EE",
    badgeText: "#163B47",
    glow: "#68B2C440",
  },
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    paddingBottom: 44,
  },
  appHeader: {
    backgroundColor: colors.espresso,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.accent,
    letterSpacing: 2,
  },
  appSubtitle: {
    fontSize: 11,
    color: "#E8DFC8",
    marginTop: 6,
    letterSpacing: 1.5,
    fontWeight: "700",
  },
  rarityLabel: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
    fontSize: 11,
    fontWeight: "900",
    color: colors.textSecondary,
    letterSpacing: 1.5,
  },
  itemCard: {
    marginHorizontal: 14,
    marginBottom: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  itemImageFrame: {
    padding: 3,
    borderRadius: 16,
    backgroundColor: colors.bgCardWhite,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  itemImage: {
    width: 62,
    height: 62,
    borderRadius: 12,
    backgroundColor: colors.bgCard2,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 3,
  },
  itemDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  rarityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: "flex-start",
    marginTop: 7,
  },
  rarityBadgeText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: 20,
    marginTop: 22,
  },
});
