import { forwardRef } from "react";
import { motion } from "framer-motion";
import { slideItemVariants } from "./SlideShell.jsx";

const heartVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: [0.34, 1.56, 0.64, 1], delay: 0.1 },
  },
};

const sigVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut", delay: 1.0 },
  },
};

const SlideFinale = forwardRef(function SlideFinale(
  { data, slideIndex, isActive, canvasRef },
  ref,
) {
  // Split body on \n\n for paragraphs
  const paragraphs = data.body.split("\n\n");

  return (
    <div
      ref={ref}
      className={`slide slide-bg-${slideIndex}`}
      id={data.id}
      data-state={isActive ? "active" : "next"}
    >
      <canvas className="bg-canvas" ref={canvasRef} />

      <motion.div
        className="slide-inner slide-inner-center"
        style={{ position: "relative", zIndex: 10 }}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.2, delayChildren: 0.05 },
          },
        }}
      >
        <motion.span className="heart-big" variants={heartVariants}>
          🤍
        </motion.span>

        <motion.div
          className="chapter chapter-center"
          variants={slideItemVariants}
        >
          <span>{data.chapterLabel}</span>
        </motion.div>

        <motion.div
          className="slide-date"
          style={{ textAlign: "center" }}
          variants={slideItemVariants}
        >
          {data.date}
        </motion.div>

        <motion.div
          className="slide-title"
          style={{ textAlign: "center" }}
          variants={slideItemVariants}
        >
          {data.title}
        </motion.div>

        <motion.p
          className="slide-text"
          style={{ textAlign: "center", margin: "0 auto" }}
          variants={slideItemVariants}
        >
          {paragraphs.map((p, i) => (
            <span key={i}>
              {p}
              {i < paragraphs.length - 1 && (
                <>
                  <br />
                  <br />
                </>
              )}
            </span>
          ))}
        </motion.p>

        <motion.div
          className="sig"
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          variants={sigVariants}
        >
          {data.signature}
        </motion.div>
      </motion.div>
    </div>
  );
});

export default SlideFinale;
