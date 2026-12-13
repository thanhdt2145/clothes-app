import { Product } from "@/types/product";
import { create } from "zustand";

interface ProductState {
    products: Product[];
    setProducts: (products: Product[]) => void
    clearProduct: () => void
}

export const useProductsStore = create<ProductState>()(
    (set) => ({
        products: [],

        setProducts: (products) => set({products}),

        clearProduct: () => set({products: []})
    })
)