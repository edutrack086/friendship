import { forwardRef } from "react";
import { motion } from "framer-motion";
import { slideItemVariants, slideItemLeft } from "./SlideShell.jsx";
import SwipeHint from "../ui/SwipeHint.jsx";

const quoteVariants = {
  hidden: { opacity: 0, x: -28, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.55 },
  },
};

const SlideQuote = forwardRef(function SlideQuote(
  { data, slideIndex, isActive, canvasRef },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`slide slide-bg-${slideIndex}`}
      id={data.id}
      data-state={isActive ? "active" : "next"}
    >
      <canvas className="bg-canvas" ref={canvasRef} />

      <motion.div
        className="slide-inner"
        style={{ position: "relative", zIndex: 10 }}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.18, delayChildren: 0.1 },
          },
        }}
      >
        <motion.div className="chapter" variants={slideItemLeft}>
          <div className="ch-line" />
          {data.chapterLabel}
        </motion.div>

        <motion.div className="slide-date" variants={slideItemVariants}>
          {data.date}
        </motion.div>

        <motion.div className="slide-title" variants={slideItemVariants}>
          {data.title}
        </motion.div>

        <motion.p className="slide-text" variants={slideItemVariants}>
          {data.bodyBefore}
        </motion.p>

        <motion.blockquote
          className="big-q"
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          variants={quoteVariants}
        >
          "{data.quote}"
        </motion.blockquote>

        <motion.p className="slide-text" variants={slideItemVariants}>
          {data.bodyAfter}
        </motion.p>
      </motion.div>

      <SwipeHint />
    </div>
  );
});

export default SlideQuote;
