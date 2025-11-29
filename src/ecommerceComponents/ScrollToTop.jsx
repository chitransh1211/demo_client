import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollToNavbar() {
  const { pathname } = useLocation();
  console.log(pathname)

  useEffect(() => {
    const navbar = document.getElementById("top-navbar");
    console.log(navbar)
    if (navbar) {
      console.log("Scrolling to navbar");
      navbar.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [pathname]);
}
