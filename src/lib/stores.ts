import type { Store } from "./types";
import { velvetine } from "../data/stores/velvetine";
export const stores: Store[] = [velvetine];
export const getStore = (slug: string) => stores.find((s) => s.slug === slug);
