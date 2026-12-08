// AmpliFit — identidad de marca (texto, sin PNG): wordmark "AmpliFit" con "Fit"
// en acento rosa, y un monograma "AF" en SVG que escala con su contenedor.

// Wordmark de dos líneas: "AmpliFit" + bajada "AI COACHING" espaciada.
export function BrandWordmark({ size = "md", color = "#fff" }: { size?: "sm" | "md"; color?: string }) {
  const sm = size === "sm";
  return (
    <span className="inline-flex flex-col items-start leading-none">
      <span className="sr-only">AmpliFit</span>
      <span
        aria-hidden
        className="font-extrabold"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: sm ? "1.5rem" : "1.875rem",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color,
          whiteSpace: "nowrap",
        }}
      >
        Ampli
        <span style={{ color: "#f472b6", textShadow: "0 0 14px rgba(244,114,182,0.35)" }}>Fit</span>
      </span>
      <span
        aria-hidden
        className="font-bold uppercase"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: sm ? "0.5rem" : "0.5625rem",
          letterSpacing: "0.42em",
          marginTop: sm ? "2px" : "3px",
          color,
          opacity: 0.6,
        }}
      >
        AI Coaching
      </span>
    </span>
  );
}

// Lettering grande de la marca (reemplaza el PNG anterior): "AmpliFit" en una línea.
export function BrandLogoLettering({ color = "#fff" }: { color?: string }) {
  return (
    <span
      aria-hidden
      className="font-extrabold"
      style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", lineHeight: 1, letterSpacing: "-0.02em", color }}
    >
      Ampli<span style={{ color: "#f472b6", textShadow: "0 0 14px rgba(244,114,182,0.35)" }}>Fit</span>
    </span>
  );
}

// Monograma "AF" en SVG con degradado rosa→azul; escala con el contenedor (w/h-full).
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`w-full h-full ${className}`} role="img" aria-label="AmpliFit">
      <defs>
        <linearGradient id="amplifit-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      <text
        x="50"
        y="52"
        dominantBaseline="central"
        textAnchor="middle"
        fontWeight="800"
        fontSize="56"
        letterSpacing="-3"
        fill="url(#amplifit-mark)"
        style={{ fontFamily: "var(--font-display), 'Arial Narrow', sans-serif" }}
      >
        AF
      </text>
    </svg>
  );
}
