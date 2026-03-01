import { forwardRef } from "react";
import { motion } from "framer-motion";
import { slideItemVariants, slideItemLeft } from "./SlideShell.jsx";
import SwipeHint from "../ui/SwipeHint.jsx";

const bubbleVariants = {
  hidden: { opacity: 0, scale: 0.88, y: 12 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.65 + i * 0.22,
    },
  }),
};

const SlideChat = forwardRef(function SlideChat(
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
          {data.body}
        </motion.p>

        <motion.div
          className="chat-wrap"
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
        >
          {data.messages.map((msg, i) => (
            <motion.div
              key={i}
              className={`bbl ${msg.from === "them" ? "bbl-them" : "bbl-me"}`}
              custom={i}
              variants={bubbleVariants}
            >
              {msg.text}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <SwipeHint />
    </div>
  );
});

export default SlideChat;
