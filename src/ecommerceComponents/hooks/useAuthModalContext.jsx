// hooks/useAuthModalContext.js
import { useOutletContext } from "react-router-dom";

export function useAuthModalContext() {
  return useOutletContext();
}
