const metrics = [
  { label: "Footwork Speed", user: 72, pro: 95 },
  { label: "Arm Angle Accuracy", user: 68, pro: 98 },
  { label: "Balance Score", user: 80, pro: 97 },
  { label: "Reaction Time", user: 75, pro: 99 },
];

const joints = [
  { cx: 100, cy: 55, label: "Head" },
  { cx: 80, cy: 100, label: "Left Shoulder" },
  { cx: 120, cy: 100, label: "Right Shoulder" },
  { cx: 65, cy: 145, label: "Left Elbow" },
  { cx: 135, cy: 145, label: "Right Elbow" },
  { cx: 55, cy: 190, label: "Left Wrist" },
  { cx: 145, cy: 190, label: "Right Wrist" },
  { cx: 100, cy: 200, label: "Hips" },
  { cx: 85, cy: 255, label: "Left Knee" },
  { cx: 115, cy: 255, label: "Right Knee" },
  { cx: 82, cy: 310, label: "Left Ankle" },
  { cx: 118, cy: 310, label: "Right Ankle" },
];

export default function ProMirrorSection() {
  return (
    <section
      id="promirror"
      data-ocid="promirror.section"
      className="pt-0 pb-36 px-4 relative overflow-hidden section-bleed-to-light"
      style={{ backgroundColor: "oklch(0.12 0.04 240)" }}
    >
      {/* Radial gradient BG */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.67 0.19 240 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center pt-28 mb-16">
          <div
            className="inline-block text-sm font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full mb-4"
            style={{
              backgroundColor: "oklch(0.67 0.19 240 / 0.1)",
              color: "oklch(0.67 0.19 240)",
              border: "1px solid oklch(0.67 0.19 240 / 0.3)",
            }}
          >
            Feature
          </div>
          <h2 className="font-display font-black text-5xl md:text-6xl mb-4 text-white">
            Pro-Mirror
          </h2>
          <p className="text-lg" style={{ color: "oklch(0.75 0.03 240)" }}>
            See yourself against the world's best
          </p>
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Skeleton SVG */}
          <div className="flex justify-center">
            <div
              className="relative rounded-3xl p-8"
              style={{
                backgroundColor: "oklch(0.10 0.05 250 / 0.6)",
                border: "1px solid oklch(0.67 0.19 240 / 0.2)",
                boxShadow: "0 0 60px oklch(0.67 0.19 240 / 0.1)",
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-4 text-center font-bold"
                style={{ color: "oklch(0.67 0.19 240)" }}
              >
                Movement Analysis Active
              </p>
              <svg
                viewBox="0 0 200 360"
                className="w-full max-w-xs mx-auto"
                style={{ height: "360px" }}
                role="img"
                aria-label="Skeleton movement analysis overlay with joint markers"
              >
                {/* Skeleton lines */}
                <g
                  stroke="oklch(0.67 0.19 240 / 0.3)"
                  strokeWidth="2"
                  fill="none"
                >
                  {/* Head circle */}
                  <circle cx="100" cy="40" r="18" />
                  {/* Neck to spine */}
                  <line x1="100" y1="58" x2="100" y2="105" />
                  {/* Shoulders */}
                  <line x1="80" y1="100" x2="120" y2="100" />
                  {/* Left arm */}
                  <line x1="80" y1="100" x2="65" y2="145" />
                  <line x1="65" y1="145" x2="55" y2="190" />
                  {/* Right arm */}
                  <line x1="120" y1="100" x2="135" y2="145" />
                  <line x1="135" y1="145" x2="145" y2="190" />
                  {/* Spine to hips */}
                  <line x1="100" y1="105" x2="100" y2="205" />
                  {/* Hips */}
                  <line x1="85" y1="205" x2="115" y2="205" />
                  {/* Left leg */}
                  <line x1="85" y1="205" x2="85" y2="255" />
                  <line x1="85" y1="255" x2="82" y2="315" />
                  {/* Right leg */}
                  <line x1="115" y1="205" x2="115" y2="255" />
                  <line x1="115" y1="255" x2="118" y2="315" />
                </g>

                {/* Joint dots with pulsing animation */}
                {joints.map((joint, i) => (
                  <g key={joint.label}>
                    {/* Outer ring glow */}
                    <circle
                      cx={joint.cx}
                      cy={joint.cy}
                      r="8"
                      fill="oklch(0.67 0.19 240 / 0.15)"
                      style={{
                        animation: `pulse-dot ${1.5 + i * 0.15}s ease-in-out infinite`,
                        transformOrigin: `${joint.cx}px ${joint.cy}px`,
                      }}
                    />
                    {/* Inner dot */}
                    <circle
                      cx={joint.cx}
                      cy={joint.cy}
                      r="4"
                      fill="oklch(0.67 0.19 240)"
                      style={{
                        filter: "drop-shadow(0 0 4px oklch(0.67 0.19 240))",
                      }}
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Metrics */}
          <div className="space-y-6">
            <div
              className="rounded-2xl p-6 mb-6"
              style={{
                backgroundColor: "oklch(0.10 0.05 250 / 0.6)",
                border: "1px solid oklch(0.67 0.19 240 / 0.15)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "oklch(0.5 0.05 240)" }}
                >
                  Legend
                </span>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-1.5 rounded-full"
                      style={{ backgroundColor: "oklch(0.67 0.19 240)" }}
                    />
                    <span style={{ color: "oklch(0.75 0.03 240)" }}>You</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-1.5 rounded-full"
                      style={{ backgroundColor: "oklch(0.72 0.17 75)" }}
                    />
                    <span style={{ color: "oklch(0.75 0.03 240)" }}>
                      Pro Benchmark
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-white">
                        {metric.label}
                      </span>
                      <div className="flex items-center gap-2 text-xs">
                        <span style={{ color: "oklch(0.67 0.19 240)" }}>
                          {metric.user}%
                        </span>
                        <span style={{ color: "oklch(0.5 0.05 240)" }}>/</span>
                        <span style={{ color: "oklch(0.72 0.17 75)" }}>
                          {metric.pro}%
                        </span>
                      </div>
                    </div>
                    {/* User bar */}
                    <div
                      className="relative h-2 rounded-full mb-1.5 overflow-hidden"
                      style={{ backgroundColor: "oklch(0.2 0.04 240)" }}
                    >
                      <div
                        className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${metric.user}%`,
                          background:
                            "linear-gradient(to right, oklch(0.55 0.19 240), oklch(0.67 0.19 240))",
                          boxShadow: "0 0 8px oklch(0.67 0.19 240 / 0.5)",
                        }}
                      />
                    </div>
                    {/* Pro bar */}
                    <div
                      className="relative h-1.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: "oklch(0.2 0.04 240)" }}
                    >
                      <div
                        className="absolute left-0 top-0 h-full rounded-full"
                        style={{
                          width: `${metric.pro}%`,
                          background:
                            "linear-gradient(to right, oklch(0.60 0.17 75), oklch(0.72 0.17 75))",
                          opacity: 0.6,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p
              className="text-sm text-center"
              style={{ color: "oklch(0.5 0.05 240)" }}
            >
              * Demo data shown. Upload your video to see your real scores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
