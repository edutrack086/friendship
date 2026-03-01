import { useEffect, useRef } from "react";

export function useCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const mxRef = useRef(0);
  const myRef = useRef(0);
  const rxRef = useRef(0);
  const ryRef = useRef(0);

  useEffect(() => {
    const onMove = (e) => {
      mxRef.current = e.clientX;
      myRef.current = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 7 + "px";
        cursorRef.current.style.top = e.clientY - 7 + "px";
      }
    };
    document.addEventListener("mousemove", onMove);

    const id = setInterval(() => {
      rxRef.current += (mxRef.current - rxRef.current) * 0.12;
      ryRef.current += (myRef.current - ryRef.current) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = rxRef.current - 18 + "px";
        ringRef.current.style.top = ryRef.current - 18 + "px";
      }
    }, 16);

    return () => {
      document.removeEventListener("mousemove", onMove);
      clearInterval(id);
    };
  }, []);

  return { cursorRef, ringRef };
}
