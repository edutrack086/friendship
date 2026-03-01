import { forwardRef } from "react";
import { motion } from "framer-motion";
import { slideItemVariants, slideItemLeft } from "./SlideShell.jsx";
import SwipeHint from "../ui/SwipeHint.jsx";

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.6 + i * 0.12,
    },
  }),
};

const SlideMilestones = forwardRef(function SlideMilestones(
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
        className="slide-inner slide-inner-wide"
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

        <motion.div
          className="cards-grid"
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
        >
          {data.cards.map((card, i) => (
            <motion.div
              key={i}
              className="card"
              custom={i}
              variants={cardVariants}
            >
              <span className="c-ico">{card.icon}</span>
              <div className="c-dt">{card.date}</div>
              <div className="c-ttl">{card.title}</div>
              <div className="c-dsc">{card.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <SwipeHint />
    </div>
  );
});

export default SlideMilestones;
