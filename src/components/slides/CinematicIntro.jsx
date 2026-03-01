import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import storyData from "../../data/storyData.json";

const { lines, closing, cta } = storyData.cinematic;

// Each line gets a style variant
const lineStyles = [
  "cinematic-line cinematic-line-large",
  "cinematic-line cinematic-line-small",
  "cinematic-line cinematic-line-small",
  "cinematic-line cinematic-line-small",
  "cinematic-line cinematic-line-large",
  "cinematic-line cinematic-line-small",
  "cinematic-line cinematic-line-accent",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.55,
      delayChildren: 0.8,
    },
  },
};

const lineVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const closingVariants = {
  hidden: { opacity: 0, letterSpacing: "0.1em" },
  visible: {
    opacity: 1,
    letterSpacing: "0.4em",
    transition: {
      duration: 1.6,
      ease: "easeOut",
      delay: lines.length * 0.55 + 1.2,
    },
  },
};

const dividerVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeOut",
      delay: lines.length * 0.55 + 2.4,
    },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
      delay: lines.length * 0.55 + 3.2,
    },
  },
};

const cornerVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: (i) => ({
    opacity: 0.3,
    scale: 1,
    transition: { duration: 0.8, delay: 0.3 + i * 0.15, ease: "easeOut" },
  }),
};

const exitVariants = {
  exit: {
    opacity: 0,
    scale: 1.04,
    filter: "blur(12px)",
    transition: { duration: 1.1, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function CinematicIntro({ onEnter }) {
  const [entered, setEntered] = useState(false);

  const handleEnter = () => {
    if (entered) return;
    setEntered(true);
    setTimeout(() => onEnter(), 1200);
  };

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          className="cinematic-page"
          key="cinematic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 1.2 } }}
          exit={exitVariants.exit}
        >
          {/* Vignette */}
          <div className="cinematic-vignette" />

          {/* Scan line */}
          <div className="cinematic-scan-line" />

          {/* Corner brackets */}
          {["tl", "tr", "bl", "br"].map((pos, i) => (
            <motion.div
              key={pos}
              className={`cinematic-corner cinematic-corner-${pos}`}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cornerVariants}
            />
          ))}

          {/* Lines */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.6rem",
              maxWidth: "700px",
            }}
          >
            {lines.map((line, i) => (
              <motion.span
                key={i}
                className={
                  lineStyles[i] || "cinematic-line cinematic-line-large"
                }
                variants={lineVariants}
              >
                {line}
              </motion.span>
            ))}
          </motion.div>

          {/* Closing label */}
          <motion.p
            className="cinematic-closing"
            variants={closingVariants}
            initial="hidden"
            animate="visible"
          >
            {closing}
          </motion.p>

          {/* Divider */}
          <motion.div
            className="cinematic-divider"
            variants={dividerVariants}
            initial="hidden"
            animate="visible"
            style={{ transformOrigin: "top" }}
          />

          {/* CTA */}
          <motion.button
            className="cinematic-cta"
            variants={ctaVariants}
            initial="hidden"
            animate="visible"
            onClick={handleEnter}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {cta}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
