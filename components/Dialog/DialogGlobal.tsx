"use client";

import { Dialog } from "@/components/ui/dialog";
import { useDialogStore } from "@/stores/useDialogStore";
import FilterDialog from "../feature/Product/FilterDialog";
import NewAddress from "./NewAddress";

export default function DialogGlobal() {
  const isOpen = useDialogStore((state) => state.isOpen);
  const type = useDialogStore((state) => state.type);
  const closeDialog = useDialogStore((state) => state.closeDialog);

  console.log("DIALOG:", isOpen, type);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeDialog();
      }}
    >
      {type === "filter-category-mobile" && (
        <FilterDialog />
      )}

      {type === "new-address" && (
        <NewAddress />
      )}
    </Dialog>
  );
}