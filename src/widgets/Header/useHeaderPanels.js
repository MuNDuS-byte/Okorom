import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const useHeaderPanels = () => {
  const [panels, setPanels] = useState({ shopCart: false });
  const { pathname } = useLocation();
  const cartRef = useRef(null);

  const closeCart = useCallback(() => {
    setPanels({ shopCart: false });
  }, []);

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  useEffect(() => {
    if (!panels.shopCart) return;

    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        closeCart();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [panels.shopCart, closeCart]);

  const toggleCart = useCallback(() => {
    setPanels((prev) => ({ shopCart: !prev.shopCart }));
  }, []);

  return { panels, toggleCart, closeCart, cartRef };
};

export default useHeaderPanels;
