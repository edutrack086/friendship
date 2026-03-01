import { useRef } from "react";

const PETAL_EMOJIS = ["🌸", "🌺", "🌷", "🌼", "🌹", "✨", "💫", "🍃"];

const petals = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  emoji: PETAL_EMOJIS[Math.floor(Math.random() * PETAL_EMOJIS.length)],
  left: Math.random() * 100,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 8,
  size: Math.random() * 1.2 + 0.8,
}));

export default function RotateOverlay({ show }) {
  return (
    <div id="rotate-overlay" style={{ display: show ? "flex" : "none" }}>
      <div className="ro-petals">
        {petals.map((p) => (
          <div
            key={p.id}
            className="ro-petal"
            style={{
              left: p.left + "%",
              animationDuration: p.duration + "s",
              animationDelay: p.delay + "s",
              fontSize: p.size + "rem",
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>
      <span className="phone-icon">📱</span>
      <h2>Rotate Your Screen</h2>
      <p>This story is best enjoyed in landscape mode</p>
    </div>
  );
}
