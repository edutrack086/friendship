import { forwardRef } from "react";
import { motion } from "framer-motion";

// Framer variants for slide content stagger
export const slideContentVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.1 },
  },
};

export const slideItemVariants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

export const slideItemLeft = {
  hidden: { opacity: 0, x: -24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

const SlideShell = forwardRef(function SlideShell(
  { id, bgClass, canvasRef, children, isActive, initialState = "next" },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`slide ${bgClass}`}
      id={id}
      data-state={isActive ? "active" : initialState}
      style={
        {
          // CSS-driven position via data-state
        }
      }
    >
      <canvas className="bg-canvas" ref={canvasRef} />
      <motion.div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          display: "contents",
        }}
        variants={slideContentVariants}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
      >
        {children}
      </motion.div>
    </div>
  );
});

export default SlideShell;
