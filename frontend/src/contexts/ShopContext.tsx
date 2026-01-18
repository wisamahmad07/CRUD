import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  subCategory: string;
  sizes: string[];
  date: number;
  bestSeller: boolean;
  discount: boolean;
  reviews: number;
  salesCount: number;
}

export type CartData = {
  [itemId: string]: {
    [size: string]: number;
  };
};

export interface ShopContextType {
  // products: Product[];
  currency: string;
  delivery_fee: number;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  showSearch: boolean;
  setShowSearch: Dispatch<SetStateAction<boolean>>;
  navigate: (to: string) => void;
  token: string | null;
  setToken: Dispatch<SetStateAction<string | null>>;
  backendUrl: string;
}

export const ShopContext = createContext<ShopContextType | undefined>(
  undefined
);
