import { forwardRef } from "react";
import { motion } from "framer-motion";
import { slideItemVariants } from "./SlideShell.jsx";
import SwipeHint from "../ui/SwipeHint.jsx";

const SlideIntro = forwardRef(function SlideIntro(
  { data, isActive, canvasRef, onBegin },
  ref,
) {
  return (
    <div
      ref={ref}
      className="slide slide-bg-0"
      id={data.id}
      data-state={isActive ? "active" : "next"}
    >
      <canvas className="bg-canvas" ref={canvasRef} />

      <div
        className="heartring"
        style={{ width: "300px", height: "300px", animationDelay: "0s" }}
      />
      <div
        className="heartring"
        style={{ width: "520px", height: "520px", animationDelay: "1.4s" }}
      />
      <div
        className="heartring"
        style={{ width: "740px", height: "740px", animationDelay: "2.8s" }}
      />

      <motion.div
        className="slide-inner slide-inner-center"
        style={{ position: "relative", zIndex: 10 }}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
        }}
      >
        <motion.div
          className="chapter chapter-center"
          variants={slideItemVariants}
        >
          <span>{data.chapter}</span>
        </motion.div>

        <motion.div className="intro-big" variants={slideItemVariants}>
          {data.title}
        </motion.div>

        <motion.p
          className="slide-title"
          style={{ textAlign: "center", marginTop: "0.8rem" }}
          variants={slideItemVariants}
        >
          {data.subtitle}
        </motion.p>

        <motion.div
          style={{ textAlign: "center" }}
          variants={slideItemVariants}
        >
          <button className="enter-btn" onClick={onBegin}>
            {data.cta} ↓
          </button>
        </motion.div>
      </motion.div>

      <SwipeHint label="Swipe or Scroll" />
    </div>
  );
});

export default SlideIntro;
