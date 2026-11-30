
import { create } from "zustand";

type DialogType = "filter-category-mobile" | "confirm" | "success" | "error" | "new-address"|null;

interface DialogStore {
  isOpen: boolean;
  type: DialogType;

  openDialog: (type: DialogType) => void;
  closeDialog: () => void;
}

export const useDialogStore = create<DialogStore>((set) => ({
  isOpen: false,
  type: null,

  openDialog: (type) => set({
    isOpen: true,
    type,
  }),

  closeDialog: () => set({
    isOpen: false,
    type: null,
  }),
}));
