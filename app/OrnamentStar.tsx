export default function MMMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 60"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      {/* Solid Isometric Twin-M Structure */}
      {/* Left 'M' Facet Block */}
      <path d="M10 48 V18 L28 6 L46 18 V48 L37 42 V24 L28 18 L19 24 V42 Z" />
      
      {/* Interlocking Right 'M' Facet Block with Depth Opacity */}
      <path 
        d="M54 48 V18 L72 6 L90 18 V48 L81 42 V24 L72 18 L63 24 V42 Z" 
        opacity="0.5" 
      />

      {/* Structural Framing Accent / Anchor */}
      <polygon points="28,52 72,52 50,60" opacity="0.8" />
    </svg>
  );
}