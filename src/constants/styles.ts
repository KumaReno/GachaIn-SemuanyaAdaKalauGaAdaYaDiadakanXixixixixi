

import { StyleSheet } from "react-native";

export const colors = {
  bg: "#0a0a0a",
  bgCard: "#111111",
  bgCard2: "#1a1a1a",
  accent: "#dcfe00",       // neon yellow-green khas ZZZ
  textPrimary: "#ffffff",
  textSecondary: "#888888",
  border: "#2a2a2a",
  borderAccent: "#dcfe00",
};

export const rarityColors = {
  SSR: {
    bg: "#1a1500",
    border: "#ffd700",
    text: "#ffd700",
    badge: "#ffd700",
    badgeText: "#000000",
    glow: "#ffd70040",
  },
  SR: {
    bg: "#160a1e",
    border: "#c77dff",
    text: "#c77dff",
    badge: "#c77dff",
    badgeText: "#000000",
    glow: "#c77dff40",
  },
  R: {
    bg: "#001a20",
    border: "#4cc9f0",
    text: "#4cc9f0",
    badge: "#4cc9f0",
    badgeText: "#000000",
    glow: "#4cc9f040",
  },
};

export const styles = StyleSheet.create({

  // Layout Utama
  screen: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Header Aplikasi
  appHeader: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: "#0a0a0a",
    borderBottomWidth: 1,
    borderBottomColor: "#dcfe0030",
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#dcfe00",
    letterSpacing: 4,
  },
  appSubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 6,
    letterSpacing: 3,
  },

  // Banner Header (persegi panjang)
  bannerHeader: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
    borderRadius: 4,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2a2a2a",
    backgroundColor: "#111111",
  },
  bannerEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    letterSpacing: 2,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: "#888888",
    marginTop: 4,
    letterSpacing: 1,
  },
  bannerStats: {
    flexDirection: "row",
    marginTop: 14,
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
    paddingTop: 12,
    width: "100%",
    justifyContent: "center",
  },
  bannerStatText: {
    color: "#888888",
    fontSize: 12,
    letterSpacing: 1,
  },

  // Rarity Section Label
  rarityLabel: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    fontSize: 11,
    fontWeight: "bold",
    color: "#444444",
    letterSpacing: 2,
  },

  // Item Card
  itemCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: 4,
    backgroundColor: "#1a1a1a",
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  itemDescription: {
    fontSize: 12,
    color: "#888888",
    lineHeight: 17,
  },
  rarityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 2,
    alignSelf: "flex-start",
    marginTop: 6,
  },
  rarityBadgeText: {
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  // Divider antar banner
  divider: {
    height: 1,
    backgroundColor: "#1a1a1a",
    marginHorizontal: 16,
    marginTop: 28,
  },
});