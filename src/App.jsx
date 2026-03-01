import { useState, useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import storyData from "./data/storyData.json";
import { useSlideEngine } from "./hooks/useSlideEngine.js";
import { useCursor } from "./hooks/useCursor.js";
import { useParticleCanvas } from "./hooks/useParticleCanvas.js";
import { useOrientation } from "./hooks/useOrientation.js";

import CinematicIntro from "./components/slides/CinematicIntro.jsx";
import SlideIntro from "./components/slides/SlideIntro.jsx";
import SlideChapter from "./components/slides/SlideChapter.jsx";
import SlideChat from "./components/slides/SlideChat.jsx";
import SlideMilestones from "./components/slides/SlideMilestones.jsx";
import SlideQuote from "./components/slides/SlideQuote.jsx";
import SlideFinale from "./components/slides/SlideFinale.jsx";
import NavDots from "./components/ui/NavDots.jsx";
import RotateOverlay from "./components/ui/RotateOverlay.jsx";

const { slides } = storyData;

// Offset: cinematic is index 0, story slides are 1–7
const CINEMATIC_IDX = -1; // managed separately
const STORY_SLIDE_COUNT = slides.length;

export default function App() {
  const [cinematicDone, setCinematicDone] = useState(false);

  const { current, goTo, slidesRef, TOTAL } = useSlideEngine();
  const { cursorRef, ringRef } = useCursor();
  const { showRotate } = useOrientation();
  const currentRef = useRef(0);

  // Keep currentRef in sync for hooks that need it
  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // Canvas configs derived from JSON
  const canvasConfigs = slides.map((s) => ({
    emojis: s.emojis,
    count: s.particleCount,
  }));
  const { canvasRefs, syncActive, spawnBurst } = useParticleCanvas(
    canvasConfigs,
    currentRef,
  );

  // Sync active canvas when slide changes
  useEffect(() => {
    syncActive(current);
  }, [current]);

  // Progress bar width (only story slides, cinematic not counted)
  const progressPct =
    STORY_SLIDE_COUNT > 1 ? (current / (STORY_SLIDE_COUNT - 1)) * 100 : 0;

  // Click burst + DOM floater
  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest("button, .dot")) return;
      spawnBurst(e.clientX, e.clientY, current);
      const cfg = slides[current];
      if (!cfg) return;
      const el = document.createElement("div");
      el.className = "click-float";
      el.textContent =
        cfg.emojis[Math.floor(Math.random() * cfg.emojis.length)];
      el.style.left = e.clientX + "px";
      el.style.top = e.clientY + "px";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2300);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [current, spawnBurst]);

  // Helper: get ref setter for slide index
  const setSlideRef = (i) => (el) => {
    slidesRef.current[i] = el;
  };

  return (
    <>
      <RotateOverlay show={showRotate} />

      {/* Custom cursor */}
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-ring" ref={ringRef} />

      {/* Film grain */}
      <div id="grain" />

      {/* Progress bar */}
      <div
        id="progress-bar"
        style={{
          width: cinematicDone ? progressPct + "%" : "0%",
          transition: "width 0.5s ease",
        }}
      />

      {/* Cinematic intro — shown until user clicks Enter */}
      <AnimatePresence>
        {!cinematicDone && (
          <CinematicIntro onEnter={() => setCinematicDone(true)} />
        )}
      </AnimatePresence>

      {/* Nav dots — only after cinematic */}
      {cinematicDone && (
        <NavDots
          total={STORY_SLIDE_COUNT}
          current={current}
          onDotClick={goTo}
        />
      )}

      {/* Slides */}
      <div id="slides">
        {/* Slide 0 — Intro */}
        <SlideIntro
          ref={setSlideRef(0)}
          data={slides[0]}
          isActive={current === 0}
          canvasRef={(el) => {
            canvasRefs.current[0] = el;
          }}
          onBegin={() => goTo(1)}
        />

        {/* Slide 1 — First Sight */}
        <SlideChapter
          ref={setSlideRef(1)}
          data={slides[1]}
          slideIndex={1}
          isActive={current === 1}
          canvasRef={(el) => {
            canvasRefs.current[1] = el;
          }}
        />

        {/* Slide 2 — Wedding Days */}
        <SlideChapter
          ref={setSlideRef(2)}
          data={slides[2]}
          slideIndex={2}
          isActive={current === 2}
          canvasRef={(el) => {
            canvasRefs.current[2] = el;
          }}
        />

        {/* Slide 3 — Chat */}
        <SlideChat
          ref={setSlideRef(3)}
          data={slides[3]}
          slideIndex={3}
          isActive={current === 3}
          canvasRef={(el) => {
            canvasRefs.current[3] = el;
          }}
        />

        {/* Slide 4 — Milestones */}
        <SlideMilestones
          ref={setSlideRef(4)}
          data={slides[4]}
          slideIndex={4}
          isActive={current === 4}
          canvasRef={(el) => {
            canvasRefs.current[4] = el;
          }}
        />

        {/* Slide 5 — Quote */}
        <SlideQuote
          ref={setSlideRef(5)}
          data={slides[5]}
          slideIndex={5}
          isActive={current === 5}
          canvasRef={(el) => {
            canvasRefs.current[5] = el;
          }}
        />

        {/* Slide 6 — Finale */}
        <SlideFinale
          ref={setSlideRef(6)}
          data={slides[6]}
          slideIndex={6}
          isActive={current === 6}
          canvasRef={(el) => {
            canvasRefs.current[6] = el;
          }}
        />
      </div>
    </>
  );
}
