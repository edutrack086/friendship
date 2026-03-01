export default function SwipeHint({ label = "Next" }) {
  return (
    <div className="swipe-hint">
      <span>{label}</span>
      <div className="sh-arrow" />
    </div>
  );
}
