import { useState, useRef, useCallback, useEffect } from "react";

const TOTAL = 7; // 7 story slides

export function useSlideEngine() {
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const busyRef = useRef(false);
  const slidesRef = useRef([]);

  const goTo = useCallback((n) => {
    if (busyRef.current || n === currentRef.current || n < 0 || n >= TOTAL)
      return;
    busyRef.current = true;

    const dir = n > currentRef.current ? 1 : -1;
    const from = slidesRef.current[currentRef.current];
    const to = slidesRef.current[n];

    if (!from || !to) {
      busyRef.current = false;
      return;
    }

    to.style.transition = "none";
    to.setAttribute("data-state", dir > 0 ? "next" : "prev");
    void to.offsetWidth;
    to.style.transition = "";

    from.setAttribute("data-state", dir > 0 ? "prev" : "next");
    to.setAttribute("data-state", "active");

    currentRef.current = n;
    setCurrent(n);
    setTimeout(() => {
      busyRef.current = false;
    }, 960);
  }, []);

  // Wheel
  useEffect(() => {
    let wt;
    const onWheel = (e) => {
      clearTimeout(wt);
      wt = setTimeout(() => {
        e.deltaY > 0
          ? goTo(currentRef.current + 1)
          : goTo(currentRef.current - 1);
      }, 60);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [goTo]);

  // Touch
  useEffect(() => {
    let ty0 = 0;
    const onTouchStart = (e) => {
      ty0 = e.touches[0].clientY;
    };
    const onTouchEnd = (e) => {
      const d = ty0 - e.changedTouches[0].clientY;
      if (Math.abs(d) > 50)
        d > 0 ? goTo(currentRef.current + 1) : goTo(currentRef.current - 1);
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [goTo]);

  // Keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight")
        goTo(currentRef.current + 1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft")
        goTo(currentRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  return { current, goTo, slidesRef, TOTAL };
}
