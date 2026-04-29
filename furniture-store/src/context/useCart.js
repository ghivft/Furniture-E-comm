import { useContext } from "react";
import { CartContext } from "./Cartcontextinstance";

export function useCart() {
  return useContext(CartContext);
}