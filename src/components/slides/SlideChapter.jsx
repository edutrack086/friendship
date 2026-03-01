import { forwardRef } from "react";
import { motion } from "framer-motion";
import { slideItemVariants, slideItemLeft } from "./SlideShell.jsx";
import SwipeHint from "../ui/SwipeHint.jsx";

const SlideChapter = forwardRef(function SlideChapter(
  { data, slideIndex, isActive, canvasRef },
  ref,
) {
  const isRight = data.type === "chapter-right";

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
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: isRight ? "right" : "left",
        }}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.18, delayChildren: 0.1 },
          },
        }}
      >
        <motion.div
          className={`chapter ${isRight ? "chapter-right" : ""}`}
          variants={slideItemLeft}
        >
          {!isRight && <div className="ch-line" />}
          {data.chapterLabel}
          {isRight && <div className="ch-line ch-line-right" />}
        </motion.div>

        <motion.div className="slide-date" variants={slideItemVariants}>
          {data.date}
        </motion.div>

        <motion.div className="slide-title" variants={slideItemVariants}>
          {data.title}
        </motion.div>

        <motion.p
          className="slide-text"
          style={isRight ? { marginLeft: "auto" } : {}}
          variants={slideItemVariants}
        >
          {data.body}
        </motion.p>
      </motion.div>

      <SwipeHint />
    </div>
  );
});

export default SlideChapter;
