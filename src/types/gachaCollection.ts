import type { GachaItem } from "../constants/data";

export interface GachaCollectionRecord {
  item_id: string;
  obtained_at: string;
}

export interface PendingGachaCollectionItem {
  entryId: string;
  itemId: string;
}

export interface GachaCollectionEntry {
  item: GachaItem;
  copies: number;
  latestObtainedAt: string;
}
