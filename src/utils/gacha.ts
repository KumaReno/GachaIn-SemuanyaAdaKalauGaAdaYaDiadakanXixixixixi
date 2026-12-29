import { getItemsByBanner, type BannerType, type GachaItem, type Rarity } from "../constants/data";

const rarityRates: { rarity: Rarity; chance: number }[] = [
  { rarity: "SSR", chance: 0.6 },
  { rarity: "SR", chance: 7.2 },
  { rarity: "R", chance: 92.2 },
];

export interface GachaHistoryEntry {
  id: number;
  item: GachaItem;
  pullNumber: number;
}

export function drawGachaItems(banner: BannerType, amount: number, firstPullNumber: number): GachaHistoryEntry[] {
  const bannerItems = getItemsByBanner(banner);

  return Array.from({ length: amount }, (_, index) => {
    const roll = Math.random() * 100;
    let cumulativeRate = 0;
    const selectedRarity = rarityRates.find(({ chance }) => {
      cumulativeRate += chance;
      return roll < cumulativeRate;
    })?.rarity ?? "R";

    const rarityItems = bannerItems.filter((item) => item.rarity === selectedRarity);
    const candidates = rarityItems.length > 0 ? rarityItems : bannerItems;
    const item = candidates[Math.floor(Math.random() * candidates.length)];

    return {
      id: firstPullNumber + index,
      item,
      pullNumber: firstPullNumber + index,
    };
  });
}
