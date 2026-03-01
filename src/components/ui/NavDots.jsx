export default function NavDots({ total, current, onDotClick }) {
  return (
    <div id="nav-dots">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`dot${current === i ? " dot-active" : ""}`}
          onClick={() => onDotClick(i)}
        />
      ))}
    </div>
  );
}
