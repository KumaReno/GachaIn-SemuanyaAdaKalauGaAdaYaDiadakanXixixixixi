import { router } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GachaCollectionCard } from "../../components/gacha/GachaCollectionCard";
import { GachaHistoryCard } from "../../components/gacha/GachaHistoryCard";
import { CloudEdge, DottedDivider, PillBadge, StarfieldDecor } from "../../components/ui/PetitDecor";
import { getItemsByBanner, type BannerType } from "../../constants/data";
import { colors, rarityColors } from "../../constants/styles";
import {
  loadGachaCollection,
  loadPendingGachaCollectionItems,
  storePendingGachaCollectionItems,
  syncGachaCollectionItems,
} from "../../services/gachaCollectionService";
import type { GachaCollectionEntry, PendingGachaCollectionItem } from "../../types/gachaCollection";
import { drawGachaItems, type GachaHistoryEntry } from "../../utils/gacha";
import { useAuth } from "../../contexts/AuthContext";

type GachaPopup = "results" | "history" | "collection" | null;

interface GachaBannerScreenProps {
  bannerType: BannerType;
  title: string;
  subtitle: string;
  accentColor: string;
}

export function GachaBannerScreen({ bannerType, title, subtitle, accentColor }: GachaBannerScreenProps) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [history, setHistory] = useState<GachaHistoryEntry[]>([]);
  const [latestResults, setLatestResults] = useState<GachaHistoryEntry[]>([]);
  const [pendingReveal, setPendingReveal] = useState<GachaHistoryEntry[]>([]);
  const [animationValues, setAnimationValues] = useState<Map<number, Animated.Value>>(() => new Map());
  const [pullCount, setPullCount] = useState(0);
  const [activePopup, setActivePopup] = useState<GachaPopup>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [collection, setCollection] = useState<GachaCollectionEntry[]>([]);
  const [isCollectionLoading, setIsCollectionLoading] = useState(true);
  const [collectionError, setCollectionError] = useState<string | null>(null);
  const [collectionSyncError, setCollectionSyncError] = useState<string | null>(null);
  const [pendingCollectionCount, setPendingCollectionCount] = useState(0);
  const [isCollectionSyncing, setIsCollectionSyncing] = useState(false);
  const [pendingQueueReadyUserId, setPendingQueueReadyUserId] = useState<string | null>(null);
  const pendingCollectionItems = useRef<PendingGachaCollectionItem[]>([]);
  const pendingQueueOwnerUserId = useRef<string | null>(null);
  const isSyncingCollection = useRef(false);
  const isPendingQueueReady = Boolean(userId && pendingQueueReadyUserId === userId);
  const ssrHistory = history.filter(({ item }) => item.rarity === "SSR");
  const collectionCopyCount = collection.reduce((total, entry) => total + entry.copies, 0);
  const bannerItemCount = getItemsByBanner(bannerType).length;
  const bannerOwnedUniqueCount = collection.filter((entry) => entry.item.banner === bannerType).length;
  const bannerCollectionPercent = bannerItemCount > 0
    ? Math.round((bannerOwnedUniqueCount / bannerItemCount) * 100)
    : 0;

  const refreshCollection = useCallback(() => {
    setIsCollectionLoading(true);
    setCollectionError(null);

    loadGachaCollection()
      .then(setCollection)
      .catch((cause: unknown) => {
        console.error("[GachaCollection] Gagal memuat koleksi:", cause);
        setCollectionError(cause instanceof Error ? cause.message : "Gagal memuat koleksi.");
      })
      .finally(() => setIsCollectionLoading(false));
  }, []);

  useEffect(() => {
    let isCurrent = true;

    loadGachaCollection()
      .then((items) => {
        if (isCurrent) setCollection(items);
      })
      .catch((cause: unknown) => {
        if (!isCurrent) return;
        console.error("[GachaCollection] Gagal memuat koleksi:", cause);
        setCollectionError(cause instanceof Error ? cause.message : "Gagal memuat koleksi.");
      })
      .finally(() => {
        if (isCurrent) setIsCollectionLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const syncPendingCollection = useCallback(async () => {
    if (!userId || isSyncingCollection.current || pendingCollectionItems.current.length === 0) return;

    isSyncingCollection.current = true;
    setIsCollectionSyncing(true);
    setCollectionSyncError(null);
    const batch = [...pendingCollectionItems.current];

    try {
      await syncGachaCollectionItems(batch);
      const syncedEntryIds = new Set(batch.map((item) => item.entryId));
      const storedItems = await loadPendingGachaCollectionItems(userId);
      const remainingItems = storedItems.filter((item) => !syncedEntryIds.has(item.entryId));
      await storePendingGachaCollectionItems(userId, remainingItems);
      if (pendingQueueOwnerUserId.current === userId) {
        pendingCollectionItems.current = remainingItems;
        setPendingCollectionCount(remainingItems.length);
        refreshCollection();
      }
    } catch (cause) {
      console.error("[GachaCollection] Gagal menyimpan hasil pull:", cause);
      if (pendingQueueOwnerUserId.current === userId) {
        setCollectionSyncError(cause instanceof Error ? cause.message : "Gagal menyimpan koleksi.");
      }
    } finally {
      isSyncingCollection.current = false;
      setIsCollectionSyncing(false);
    }
  }, [refreshCollection, userId]);

  useEffect(() => {
    let isCurrent = true;
    pendingCollectionItems.current = [];
    pendingQueueOwnerUserId.current = userId;

    if (!userId) {
      return () => {
        isCurrent = false;
      };
    }

    loadPendingGachaCollectionItems(userId)
      .then((items) => {
        if (!isCurrent) return;
        pendingCollectionItems.current = items;
        setPendingCollectionCount(items.length);
        setCollectionSyncError(null);
        setPendingQueueReadyUserId(userId);
        if (items.length > 0) void syncPendingCollection();
      })
      .catch((cause: unknown) => {
        if (!isCurrent) return;
        console.error("[GachaCollection] Gagal memulihkan antrean lokal:", cause);
        setCollectionSyncError(cause instanceof Error ? cause.message : "Antrean koleksi lokal gagal dibaca.");
        setPendingQueueReadyUserId(userId);
      });

    return () => {
      isCurrent = false;
    };
  }, [syncPendingCollection, userId]);

  const openCollection = () => {
    setActivePopup("collection");
    refreshCollection();
  };

  useEffect(() => {
    if (pendingReveal.length === 0) return;

    const reveal = Animated.stagger(
      120,
      pendingReveal.map(({ id }) => {
        const animation = animationValues.get(id);
        if (!animation) {
          console.warn(`[Gacha] Nilai animasi tidak ditemukan untuk hasil ${id}.`);
          return Animated.delay(0);
        }

        return Animated.timing(animation, {
          toValue: 1,
          duration: 260,
          useNativeDriver: true,
        });
      }),
    );

    reveal.start(({ finished }) => {
      if (finished) {
        setIsAnimating(false);
        setPendingReveal([]);
      }
    });

    return () => reveal.stop();
  }, [animationValues, pendingReveal]);

  const pull = (amount: 1 | 10) => {
    if (!isPendingQueueReady) return;
    const results = drawGachaItems(bannerType, amount, pullCount + 1);
    setAnimationValues((current) => {
      const next = new Map(current);
      results.forEach(({ id }) => next.set(id, new Animated.Value(0)));
      return next;
    });

    setLatestResults(results);
    setPendingReveal(results);
    setHistory((current) => [...results, ...current]);
    setPullCount((current) => current + amount);
    setIsAnimating(true);
    setActivePopup("results");

    const newPendingItems = results.map(({ item }, index) => ({
      entryId: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${index}`,
      itemId: item.id,
    }));
    pendingCollectionItems.current = [
      ...pendingCollectionItems.current,
      ...newPendingItems,
    ];
    setPendingCollectionCount(pendingCollectionItems.current.length);
    setCollectionSyncError(null);
    if (!userId) {
      setCollectionSyncError("Sesi akun tidak tersedia. Masuk kembali untuk menyimpan koleksi.");
      return;
    }

    void storePendingGachaCollectionItems(userId, pendingCollectionItems.current)
      .then(() => syncPendingCollection())
      .catch((cause: unknown) => {
        console.error("[GachaCollection] Gagal menyimpan antrean lokal:", cause);
        setCollectionSyncError(cause instanceof Error ? cause.message : "Antrean koleksi lokal gagal disimpan.");
      });
  };

  const closePopup = () => {
    if (pendingReveal.length > 0) {
      pendingReveal.forEach(({ id }) => animationValues.get(id)?.setValue(1));
      setPendingReveal([]);
      setIsAnimating(false);
    }
    setActivePopup(null);
  };

  const renderAnimatedResult = (entry: GachaHistoryEntry) => {
    const animation = animationValues.get(entry.id);
    if (!animation) return null;

    return <GachaHistoryCard key={entry.id} entry={entry} animation={animation} />;
  };

  const popupTitle = activePopup === "history"
    ? "Riwayat Gacha"
    : activePopup === "collection"
      ? "Koleksi Permanen"
      : `Hasil Gacha ${latestResults.length}×`;
  const popupSubtitle = activePopup === "history"
    ? `${history.length} item didapat selama sesi ini`
    : activePopup === "collection"
      ? `${collection.length} item unik · ${collectionCopyCount} total salinan`
      : `${latestResults.length} item dari tarikan terbaru`;

  const isPullDisabled = isAnimating || !isPendingQueueReady;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Starry Night Header */}
        <View style={[styles.nightHeader, { paddingTop: insets.top + 10 }]}>
          <StarfieldDecor />
          <View style={styles.navigationActions}>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [styles.navPill, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Text style={styles.navPillText}>‹ Kembali</Text>
            </Pressable>
            <Pressable
              onPress={() => router.replace("/")}
              style={({ pressed }) => [styles.navPill, styles.homePill, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Ke beranda"
            >
              <Text style={styles.homePillText}>Beranda</Text>
            </Pressable>
          </View>

          <View style={styles.headerCenter}>
            <PillBadge label="SIMULASI GACHA" tone="gold" />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
          <CloudEdge />
        </View>

        {/* Cozy Gacha Control Card */}
        <View style={styles.heroCard}>
          <View style={styles.rateStrip}>
            <View style={[styles.ratePill, { backgroundColor: rarityColors.SSR.bg, borderColor: rarityColors.SSR.border }]}>
              <Text style={[styles.rateText, { color: rarityColors.SSR.text }]}>SSR 0.6%</Text>
            </View>
            <View style={[styles.ratePill, { backgroundColor: rarityColors.SR.bg, borderColor: rarityColors.SR.border }]}>
              <Text style={[styles.rateText, { color: rarityColors.SR.text }]}>SR 7.2%</Text>
            </View>
            <View style={[styles.ratePill, { backgroundColor: rarityColors.R.bg, borderColor: rarityColors.R.border }]}>
              <Text style={[styles.rateText, { color: rarityColors.R.text }]}>R 92.2%</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              disabled={isPullDisabled}
              onPress={() => pull(1)}
              style={({ pressed }) => [
                styles.pullButton,
                styles.singlePullButton,
                pressed && styles.pressed,
                isPullDisabled && styles.disabled,
              ]}
            >
              <Text style={styles.singlePullTitle}>{isPendingQueueReady ? "GACHA 1×" : "MEMUAT..."}</Text>
              <Text style={styles.singlePullCaption}>{isPendingQueueReady ? "1 item acak" : "Memeriksa antrean"}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={isPullDisabled}
              onPress={() => pull(10)}
              style={({ pressed }) => [
                styles.pullButton,
                styles.tenPullButton,
                pressed && styles.pressed,
                isPullDisabled && styles.disabled,
              ]}
            >
              <Text style={styles.tenPullTitle}>{isPendingQueueReady ? "GACHA 10×" : "MEMUAT..."}</Text>
              <Text style={styles.tenPullCaption}>{isPendingQueueReady ? "10 item sekaligus" : "Memeriksa antrean"}</Text>
            </Pressable>
          </View>

          <View style={styles.sessionPill}>
            <Text style={styles.sessionCount}>TOTAL TARIKAN SESI INI: {pullCount}</Text>
          </View>
        </View>

        {/* Quick Actions: History & Permanent Collection */}
        <View style={styles.quickActionRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setActivePopup("history")}
            style={({ pressed }) => [styles.quickCard, pressed && styles.pressed]}
          >
            <Text style={styles.quickCardTitle}>Riwayat Sesi</Text>
            <View style={[styles.countPill, { backgroundColor: rarityColors.SSR.badge }]}>
              <Text style={[styles.countPillText, { color: rarityColors.SSR.badgeText }]}>{history.length} ITEM</Text>
            </View>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={openCollection}
            style={({ pressed }) => [styles.quickCard, pressed && styles.pressed]}
          >
            <Text style={styles.quickCardTitle}>Koleksi Permanen</Text>
            <View style={[styles.countPill, { backgroundColor: colors.tealSoft }]}>
              <Text style={[styles.countPillText, { color: colors.teal }]}>{collectionCopyCount} ITEM</Text>
            </View>
          </Pressable>
        </View>

        {/* Collection Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Progres Koleksi Banner</Text>
            <Text style={styles.progressPercent}>
              {isCollectionLoading || collectionError ? "—" : `${bannerCollectionPercent}%`}
            </Text>
          </View>
          <Text style={styles.collectionProgressLabel}>
            {isCollectionLoading
              ? "Memuat progres koleksi..."
              : collectionError
                ? "Progres koleksi belum tersedia"
                : `${bannerOwnedUniqueCount} dari ${bannerItemCount} item unik terkumpul`}
          </Text>
          {!isCollectionLoading && !collectionError ? (
            <View
              accessibilityLabel={`Koleksi banner ${title}: ${bannerOwnedUniqueCount} dari ${bannerItemCount} item unik`}
              style={styles.collectionProgressTrack}
            >
              <View
                style={[
                  styles.collectionProgressFill,
                  { width: `${bannerCollectionPercent}%`, backgroundColor: accentColor || colors.teal },
                ]}
              />
            </View>
          ) : null}
          <Text style={styles.historyNote}>
            Salinan duplikat tetap tersimpan di koleksi tanpa menambah persentase item unik.
          </Text>

          {collectionSyncError ? (
            <View style={styles.syncErrorBox}>
              <Text style={styles.syncErrorText}>{collectionSyncError}</Text>
              <Pressable onPress={() => void syncPendingCollection()} disabled={isCollectionSyncing} accessibilityRole="button">
                <Text style={styles.syncRetryText}>{isCollectionSyncing ? "MENYIMPAN..." : "COBA SINKRONKAN LAGI"}</Text>
              </Pressable>
            </View>
          ) : pendingCollectionCount > 0 ? (
            <Text style={styles.pendingNote}>{pendingCollectionCount} item menunggu koneksi untuk disimpan.</Text>
          ) : null}
        </View>

        {/* SSR Spotlight Section */}
        <View style={styles.ssrSection}>
          <DottedDivider style={styles.ssrDivider} />
          <View style={styles.ssrHeading}>
            <Text style={styles.sectionTitle}>SSR Didapat Sesi Ini</Text>
            <View style={styles.ssrBadge}>
              <Text style={styles.ssrInlineCount}>{ssrHistory.length} ITEM</Text>
            </View>
          </View>
          {ssrHistory.length > 0 ? (
            ssrHistory.map(renderAnimatedResult)
          ) : (
            <View style={styles.emptySsrState}>
              <Text style={styles.emptySsrText}>
                SSR yang didapat akan tercatat di sini beserta nomor tarikan-nya.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <Modal
        visible={activePopup !== null}
        transparent
        animationType="fade"
        onRequestClose={closePopup}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closePopup} accessibilityLabel="Tutup popup" />
          <View style={styles.popupPanel}>
            <View style={styles.popupHeader}>
              <View style={styles.popupHeadingText}>
                <Text style={styles.popupTitle}>{popupTitle}</Text>
                <Text style={styles.popupSubtitle}>{popupSubtitle}</Text>
              </View>
              <Pressable
                onPress={closePopup}
                style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
                accessibilityRole="button"
                accessibilityLabel="Tutup"
              >
                <Text style={styles.closeButtonText}>TUTUP</Text>
              </Pressable>
            </View>

            <ScrollView style={styles.popupListViewport} contentContainerStyle={styles.popupList} showsVerticalScrollIndicator={false}>
              {activePopup === "collection" ? (
                isCollectionLoading ? (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyCaption}>Memuat koleksi dari server...</Text>
                  </View>
                ) : collectionError ? (
                  <View style={styles.emptyState}>
                    <Text style={styles.collectionErrorTitle}>Koleksi belum bisa dimuat</Text>
                    <Text style={styles.emptyCaption}>{collectionError}</Text>
                    <Pressable onPress={refreshCollection} style={styles.retryButton} accessibilityRole="button">
                      <Text style={styles.retryButtonText}>COBA LAGI</Text>
                    </Pressable>
                  </View>
                ) : collection.length > 0 ? (
                  collection.map((entry) => <GachaCollectionCard key={entry.item.id} entry={entry} />)
                ) : (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>Koleksi masih kosong</Text>
                    <Text style={styles.emptyCaption}>Item yang didapat akan tersimpan di sini secara permanen.</Text>
                  </View>
                )
              ) : activePopup === "history" ? (
                history.length > 0 ? history.map(renderAnimatedResult) : (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>Belum ada histori</Text>
                    <Text style={styles.emptyCaption}>Item yang didapat dari gacha akan muncul di sini.</Text>
                  </View>
                )
              ) : latestResults.map(renderAnimatedResult)}
            </ScrollView>

            {activePopup === "collection" && pendingCollectionCount > 0 ? (
              <Pressable
                onPress={() => void syncPendingCollection()}
                disabled={isCollectionSyncing}
                style={styles.collectionSyncButton}
                accessibilityRole="button"
              >
                <Text style={styles.collectionSyncButtonText}>
                  {isCollectionSyncing ? "MENYIMPAN ITEM..." : `SINKRONKAN ${pendingCollectionCount} ITEM`}
                </Text>
              </Pressable>
            ) : null}
            {activePopup === "results" ? (
              <View style={styles.resultFooterBox}>
                <Text style={styles.resultFooter}>HASIL BARU DITAMBAHKAN KE SESI GACHA</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 40 },
  nightHeader: {
    backgroundColor: colors.nightTop,
    paddingHorizontal: 16,
    paddingBottom: 38,
    position: "relative",
    overflow: "hidden",
  },
  navigationActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navPill: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "#FFFFFF1E",
    borderWidth: 1,
    borderColor: "#FFFFFF2E",
  },
  navPillText: {
    color: colors.textOnNight,
    fontSize: 12,
    fontWeight: "800",
  },
  homePill: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  homePillText: {
    color: colors.espresso,
    fontSize: 12,
    fontWeight: "900",
  },
  headerCenter: {
    alignItems: "center",
    marginTop: 18,
  },
  title: {
    color: colors.textOnNight,
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 1.2,
    marginTop: 10,
    textAlign: "center",
  },
  subtitle: {
    color: colors.textNightMuted,
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
  },
  heroCard: {
    marginHorizontal: 16,
    marginTop: -12,
    padding: 18,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: colors.bgCardWhite,
    alignItems: "center",
    backgroundColor: colors.bgCard,
    shadowColor: colors.espresso,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  rateStrip: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  ratePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  rateText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  actions: {
    flexDirection: "row",
    width: "100%",
    gap: 10,
    marginTop: 18,
  },
  pullButton: {
    flex: 1,
    minHeight: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  singlePullButton: {
    backgroundColor: colors.bgCard2,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  tenPullButton: {
    backgroundColor: colors.accent,
  },
  pressed: { opacity: 0.82, transform: [{ scale: 0.97 }] },
  disabled: { opacity: 0.55 },
  singlePullTitle: { color: colors.espresso, fontSize: 13, fontWeight: "900", letterSpacing: 0.6 },
  singlePullCaption: { color: colors.textSecondary, fontSize: 10, marginTop: 2, fontWeight: "600" },
  tenPullTitle: { color: colors.espresso, fontSize: 13, fontWeight: "900", letterSpacing: 0.6 },
  tenPullCaption: { color: colors.espressoSoft, fontSize: 10, marginTop: 2, fontWeight: "700" },
  sessionPill: {
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.bgCard2,
  },
  sessionCount: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  quickActionRow: {
    flexDirection: "row",
    gap: 10,
    marginHorizontal: 16,
    marginTop: 14,
  },
  quickCard: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderWidth: 1.5,
    borderColor: colors.bgCardWhite,
    borderRadius: 20,
    padding: 14,
    alignItems: "center",
    gap: 8,
    shadowColor: colors.espresso,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  quickCardTitle: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "800",
  },
  countPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  progressCard: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: colors.bgCard,
    borderWidth: 1.5,
    borderColor: colors.bgCardWhite,
    borderRadius: 22,
    padding: 16,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressTitle: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "800",
  },
  progressPercent: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: "900",
  },
  collectionProgressLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  collectionProgressTrack: {
    height: 10,
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: colors.bgCard2,
    marginTop: 10,
  },
  collectionProgressFill: {
    height: "100%",
    borderRadius: 999,
  },
  historyNote: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 8,
  },
  syncErrorBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.errorBg,
    borderWidth: 1,
    borderColor: colors.errorBorder,
    alignItems: "center",
  },
  syncErrorText: { color: colors.errorText, fontSize: 11, lineHeight: 16, textAlign: "center" },
  syncRetryText: { color: colors.teal, fontSize: 11, fontWeight: "900", letterSpacing: 0.6, marginTop: 8 },
  pendingNote: { color: colors.warningText, fontSize: 11, fontWeight: "700", marginTop: 8 },
  ssrSection: { marginHorizontal: 16, marginTop: 10 },
  ssrDivider: { marginVertical: 14 },
  ssrHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  ssrBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: rarityColors.SSR.badge,
  },
  ssrInlineCount: {
    color: rarityColors.SSR.badgeText,
    fontSize: 10,
    fontWeight: "900",
  },
  emptySsrState: {
    backgroundColor: colors.bgCard,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    gap: 6,
  },
  emptySsrText: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
  },
  overlay: {
    flex: 1,
    backgroundColor: "#14223B9E",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 28,
  },
  popupPanel: {
    width: "100%",
    height: "84%",
    backgroundColor: colors.bgCard,
    borderWidth: 2,
    borderColor: colors.bgCardWhite,
    borderRadius: 28,
    overflow: "hidden",
  },
  popupHeader: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: colors.bgCardWhite,
    borderBottomWidth: 1,
    borderColor: colors.borderLight,
  },
  popupHeadingText: { flex: 1, paddingRight: 10 },
  popupTitle: { color: colors.textPrimary, fontSize: 17, fontWeight: "900" },
  popupSubtitle: { color: colors.textSecondary, fontSize: 11, marginTop: 3, fontWeight: "600" },
  closeButton: {
    minWidth: 56,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bgCard2,
  },
  closeButtonText: { color: colors.espresso, fontSize: 9, fontWeight: "900" },
  popupListViewport: { flex: 1 },
  popupList: { paddingHorizontal: 14, paddingTop: 14, paddingBottom: 14 },
  emptyState: { flex: 1, minHeight: 220, alignItems: "center", justifyContent: "center", padding: 24 },
  emptyTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: "800", marginTop: 8 },
  emptyCaption: { color: colors.textSecondary, fontSize: 12, marginTop: 4, textAlign: "center", lineHeight: 17 },
  collectionErrorTitle: { color: colors.errorText, fontSize: 14, fontWeight: "900", marginTop: 8 },
  retryButton: {
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  retryButtonText: { color: colors.espresso, fontSize: 11, fontWeight: "900", letterSpacing: 0.8 },
  collectionSyncButton: {
    alignSelf: "center",
    marginHorizontal: 14,
    marginBottom: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  collectionSyncButtonText: { color: colors.espresso, fontSize: 11, fontWeight: "900", letterSpacing: 0.8 },
  resultFooterBox: {
    backgroundColor: colors.bgCardWhite,
    borderTopWidth: 1,
    borderColor: colors.borderLight,
    paddingVertical: 12,
  },
  resultFooter: {
    color: colors.teal,
    textAlign: "center",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
});
