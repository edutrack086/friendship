import { useState, useEffect } from "react";

export function useOrientation() {
  const [showRotate, setShowRotate] = useState(false);

  useEffect(() => {
    const check = () => {
      const isPortrait = window.innerHeight > window.innerWidth;
      const isMobile = window.innerWidth < 900 || window.innerHeight < 900;
      setShowRotate(isPortrait && isMobile);
    };
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", () => setTimeout(check, 300));
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  return { showRotate };
}
