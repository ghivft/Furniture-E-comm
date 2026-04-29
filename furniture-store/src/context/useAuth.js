import { useContext } from "react";
import { AuthContext } from "./Authcontextinstance";

export function useAuth() {
  return useContext(AuthContext);
}