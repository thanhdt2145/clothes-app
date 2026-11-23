"use client";

import {
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PriceFilter from "./PriceFilter";
import AsideFilter from "./CategoryFilter";
import SelectFilter from "./SelectFilter";
import SelectSize from "./SelectSize";
import { Button } from "@/components/ui/button";
import PrivewFilter from "./PrivewFilter";
import { Separator } from "@/components/ui/separator";
import CategoryFilter from "./CategoryFilter";
import SelectColor from "./SelectColor";
import { MoveRight } from "lucide-react";


export default function FilterDialog() {
  return (
    <DialogContent showCloseButton={false} className="rounded-3xl px-0">
      <PrivewFilter />
      <Separator />
      <CategoryFilter />
      <Separator />
      <SelectSize />
      <Separator />
      <SelectColor />
      <Separator />
      <PriceFilter />
      <DialogFooter className="bg-white border-gray-200 flex-row justify-center items-center m-0 w-full pb-0">
        <DialogClose render={<Button variant="outline" className="flex-1 h-14">Hủy</Button>}/>
        <Button variant="destructive" className="flex gap-3 items-center flex-1 h-14">
          Xem 10 sản phẩm <MoveRight className="size-4 font-bold" />
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}