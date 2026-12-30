import type { StateCreator } from "zustand";
import type { Mapping } from "../api";
import type { Store } from "./index";

export interface MappingsSlice {
  mappings: Mapping[];
  setMappings: (mappings: Mapping[]) => void;
}

export const createMappingsSlice: StateCreator<Store, [], [], MappingsSlice> = (
  set,
) => ({
  mappings: [],
  setMappings: (mappings) => set({ mappings }),
});
