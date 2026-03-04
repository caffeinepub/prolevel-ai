import { AlertTriangle } from "lucide-react";
import { useState } from "react";

interface HotSpot {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  label: string;
  risk: "High" | "Medium" | "Low";
  detail: string;
}

const hotspots: HotSpot[] = [
  {
    id: "left-knee",
    cx: 82,
    cy: 265,
    rx: 18,
    ry: 14,
    label: "Left Knee",
    risk: "High",
    detail: "Lateral instability detected. Reduce lateral cuts.",
  },
  {
    id: "right-shoulder",
    cx: 128,
    cy: 100,
    rx: 16,
    ry: 13,
    label: "Right Shoulder",
    risk: "Medium",
    detail: "Slight rotator cuff strain pattern. Warm up thoroughly.",
  },
  {
    id: "lower-back",
    cx: 100,
    cy: 200,
    rx: 20,
    ry: 12,
    label: "Lower Back",
    risk: "Medium",
    detail: "Hyperextension risk during explosive movements.",
  },
];

const riskColors: Record<string, string> = {
  High: "oklch(0.65 0.22 35)",
  Medium: "oklch(0.72 0.17 75)",
  Low: "oklch(0.67 0.19 240)",
};

const badgeStyles: Record<string, React.CSSProperties> = {
  High: {
    backgroundColor: "oklch(0.65 0.22 35 / 0.15)",
    color: "oklch(0.65 0.22 35)",
    border: "1px solid oklch(0.65 0.22 35 / 0.4)",
  },
  Medium: {
    backgroundColor: "oklch(0.72 0.17 75 / 0.15)",
    color: "oklch(0.55 0.17 75)",
    border: "1px solid oklch(0.72 0.17 75 / 0.4)",
  },
  Low: {
    backgroundColor: "oklch(0.67 0.19 240 / 0.15)",
    color: "oklch(0.67 0.19 240)",
    border: "1px solid oklch(0.67 0.19 240 / 0.4)",
  },
};

export default function HeatmapSection() {
  const [activeSpot, setActiveSpot] = useState<string | null>(null);

  return (
    <section
      id="heatmap"
      data-ocid="heatmap.section"
      className="pt-0 pb-36 px-4 relative overflow-hidden section-bleed-to-light"
      style={{ backgroundColor: "oklch(0.12 0.04 240)" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 30% 60%, oklch(0.65 0.22 35 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center pt-28 mb-16">
          <div
            className="inline-block text-sm font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full mb-4"
            style={{
              backgroundColor: "oklch(0.65 0.22 35 / 0.1)",
              color: "oklch(0.65 0.22 35)",
              border: "1px solid oklch(0.65 0.22 35 / 0.3)",
            }}
          >
            AI Detection
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl mb-4 text-white">
            Weak Spot Detector
          </h2>
          <p className="text-lg" style={{ color: "oklch(0.75 0.03 240)" }}>
            AI finds your risk zones before injuries do.
          </p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Body Silhouette */}
          <div className="flex justify-center">
            <div
              className="relative rounded-3xl p-8"
              style={{
                backgroundColor: "oklch(0.10 0.05 250 / 0.6)",
                border: "1px solid oklch(0.65 0.22 35 / 0.15)",
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-4 text-center font-bold"
                style={{ color: "oklch(0.65 0.22 35)" }}
              >
                Risk Zone Map
              </p>
              <svg
                viewBox="0 0 200 380"
                className="w-full max-w-xs mx-auto"
                style={{ height: "380px" }}
                role="img"
                aria-label="Human body silhouette showing injury risk zones"
              >
                {/* Body outline */}
                <g
                  fill="none"
                  stroke="oklch(0.4 0.05 240)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                >
                  {/* Head */}
                  <circle cx="100" cy="38" r="22" />
                  {/* Torso */}
                  <path d="M72 68 L65 90 L60 170 L75 175 L75 195 L125 195 L125 175 L140 170 L135 90 L128 68 Z" />
                  {/* Left arm */}
                  <path d="M72 75 L55 100 L48 150 L45 195" />
                  {/* Right arm */}
                  <path d="M128 75 L145 100 L152 150 L155 195" />
                  {/* Left leg */}
                  <path d="M83 195 L78 265 L75 340 L85 340" />
                  {/* Right leg */}
                  <path d="M117 195 L122 265 L125 340 L115 340" />
                  {/* Feet */}
                  <path d="M75 340 L70 340 L65 345 L85 345 L85 340" />
                  <path d="M125 340 L130 340 L135 345 L115 345 L115 340" />
                </g>

                {/* Hotspot zones */}
                {hotspots.map((spot) => {
                  const color = riskColors[spot.risk];
                  return (
                    <g key={spot.id}>
                      {/* Radar ping rings */}
                      <ellipse
                        cx={spot.cx}
                        cy={spot.cy}
                        rx={spot.rx * 1.5}
                        ry={spot.ry * 1.5}
                        fill="none"
                        stroke={color}
                        strokeWidth="1"
                        opacity="0"
                        style={{
                          animation: `radar-ping 2s ease-out ${spot.id === "left-knee" ? "0s" : spot.id === "right-shoulder" ? "0.7s" : "1.4s"} infinite`,
                        }}
                      />
                      {/* Glow zone */}
                      <ellipse
                        cx={spot.cx}
                        cy={spot.cy}
                        rx={spot.rx}
                        ry={spot.ry}
                        fill={`${color.replace(")", " / 0.25)")}`}
                        style={{
                          filter: `drop-shadow(0 0 6px ${color})`,
                          animation: "pulse-glow 2s ease-in-out infinite",
                          cursor: "pointer",
                        }}
                        onMouseEnter={() => setActiveSpot(spot.id)}
                        onMouseLeave={() => setActiveSpot(null)}
                      />
                    </g>
                  );
                })}

                {/* Tooltip label on hover */}
                {activeSpot &&
                  (() => {
                    const spot = hotspots.find((h) => h.id === activeSpot);
                    if (!spot) return null;
                    return (
                      <g>
                        <rect
                          x={spot.cx - 55}
                          y={spot.cy - 45}
                          width="110"
                          height="28"
                          rx="6"
                          fill="oklch(0.15 0.05 250)"
                          stroke="oklch(0.65 0.22 35 / 0.5)"
                          strokeWidth="1"
                        />
                        <text
                          x={spot.cx}
                          y={spot.cy - 27}
                          textAnchor="middle"
                          fill="oklch(0.65 0.22 35)"
                          fontSize="9"
                          fontWeight="bold"
                          fontFamily="Mona Sans, system-ui, sans-serif"
                        >
                          {spot.label} — {spot.risk} Risk
                        </text>
                      </g>
                    );
                  })()}
              </svg>
            </div>
          </div>

          {/* Legend / Details */}
          <div className="space-y-4">
            <h3 className="font-display font-black text-xl text-white mb-6 flex items-center gap-2">
              <AlertTriangle
                className="w-5 h-5"
                style={{ color: "oklch(0.65 0.22 35)" }}
              />
              Detected Weak Spots
            </h3>

            {hotspots.map((spot) => (
              <div
                key={spot.id}
                data-ocid="heatmap.tooltip"
                className="rounded-2xl p-5 cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor:
                    activeSpot === spot.id
                      ? "oklch(0.15 0.06 250 / 0.8)"
                      : "oklch(0.10 0.05 250 / 0.6)",
                  border: `1px solid ${
                    activeSpot === spot.id
                      ? riskColors[spot.risk].replace(")", " / 0.5)")
                      : "oklch(0.3 0.04 240 / 0.4)"
                  }`,
                  boxShadow:
                    activeSpot === spot.id
                      ? `0 0 20px ${riskColors[spot.risk].replace(")", " / 0.15)")}`
                      : "none",
                }}
                onMouseEnter={() => setActiveSpot(spot.id)}
                onMouseLeave={() => setActiveSpot(null)}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="font-display font-bold text-white">
                    {spot.label}
                  </span>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={badgeStyles[spot.risk]}
                  >
                    {spot.risk} Risk
                  </span>
                </div>
                <p className="text-sm" style={{ color: "oklch(0.6 0.05 240)" }}>
                  {spot.detail}
                </p>

                {/* Risk bar */}
                <div
                  className="mt-3 h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: "oklch(0.2 0.04 240)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width:
                        spot.risk === "High"
                          ? "85%"
                          : spot.risk === "Medium"
                            ? "55%"
                            : "25%",
                      backgroundColor: riskColors[spot.risk],
                      boxShadow: `0 0 6px ${riskColors[spot.risk]}`,
                    }}
                  />
                </div>
              </div>
            ))}

            <div
              className="rounded-xl p-4 text-sm mt-6"
              style={{
                backgroundColor: "oklch(0.10 0.05 250 / 0.4)",
                border: "1px solid oklch(0.3 0.04 240 / 0.4)",
                color: "oklch(0.5 0.05 240)",
              }}
            >
              Upload your footage to generate a personalized injury risk report
              for your sport and position.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
