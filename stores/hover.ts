// stores/hover.ts
import { create } from "zustand";

type HoverState = {
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  closeHoverId: () => void
};

export const useHoverStore = create<HoverState>((set) => ({
  hoveredId: null,
  setHoveredId: (hoveredId) => set({ hoveredId }),
  closeHoverId: () => set({hoveredId: null})
}));