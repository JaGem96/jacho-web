export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Shield Base (Teal - representing health and protection) */}
      <path d="M50 5 L90 20 L90 55 C90 75 70 90 50 95 C30 90 10 75 10 55 L10 20 Z" fill="#0f766e" />
      {/* Medical Cross (White) */}
      <path d="M42 30 H58 V42 H70 V58 H58 V70 H42 V70 V58 H30 V42 H42 Z" fill="white" />
      {/* Heart Accent (Red - representing compassion/heart) */}
      <path d="M50 82 C46 78 42 74 42 70 C42 66 46 66 50 70 C54 66 58 66 58 70 C58 74 54 78 50 82 Z" fill="#ef4444" />
    </svg>
  );
}