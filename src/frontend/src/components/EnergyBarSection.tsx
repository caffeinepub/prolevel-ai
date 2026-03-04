import { Flame, Zap } from "lucide-react";

export default function EnergyBarSection() {
  return (
    <section
      id="energybar"
      data-ocid="energybar.section"
      className="pt-0 pb-36 px-4 relative overflow-hidden section-bleed-to-dark"
      style={{ backgroundColor: "oklch(0.97 0.015 75)" }}
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.15 0.05 250) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center pt-28 mb-16">
          <div
            className="inline-block text-sm font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full mb-4"
            style={{
              backgroundColor: "oklch(0.72 0.17 75 / 0.15)",
              color: "oklch(0.55 0.17 75)",
              border: "1px solid oklch(0.72 0.17 75 / 0.4)",
            }}
          >
            Dashboard
          </div>
          <h2
            className="font-display font-black text-5xl md:text-6xl mb-4"
            style={{ color: "oklch(0.15 0.05 250)" }}
          >
            Energy Bar
          </h2>
          <p className="text-lg" style={{ color: "oklch(0.4 0.03 240)" }}>
            Know your limits. Exceed them.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left card — Today's Load */}
          <div
            className="rounded-3xl p-6 order-2 md:order-1"
            style={{
              backgroundColor: "oklch(1 0 0)",
              boxShadow: "0 4px 24px oklch(0.15 0.05 250 / 0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Zap
                className="w-5 h-5"
                style={{ color: "oklch(0.65 0.22 35)" }}
              />
              <h3
                className="font-display font-bold text-lg"
                style={{ color: "oklch(0.15 0.05 250)" }}
              >
                Today's Load
              </h3>
            </div>
            <p
              className="text-sm mb-5"
              style={{ color: "oklch(0.4 0.03 240)" }}
            >
              Fatigue intensity level
            </p>
            <div className="flex gap-2 mb-4">
              {Array.from({ length: 10 }, (_, i) => `load-bar-${i}`).map(
                (key, i) => (
                  <div
                    key={key}
                    className="flex-1 h-6 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor:
                        i < 7
                          ? `oklch(${0.65 - i * 0.02} 0.22 35 / ${1 - i * 0.08})`
                          : "oklch(0.88 0.015 240)",
                    }}
                  />
                ),
              )}
            </div>
            <div
              className="flex justify-between text-xs font-medium"
              style={{ color: "oklch(0.5 0.05 240)" }}
            >
              <span>Low</span>
              <span
                className="font-bold"
                style={{ color: "oklch(0.65 0.22 35)" }}
              >
                High
              </span>
            </div>
            <div
              className="mt-4 pt-4 text-sm font-semibold"
              style={{
                borderTop: "1px solid oklch(0.88 0.015 240)",
                color: "oklch(0.65 0.22 35)",
              }}
            >
              Moderate load — pace yourself
            </div>
          </div>

          {/* Center — Battery */}
          <div className="flex flex-col items-center order-1 md:order-2">
            <div
              className="relative w-36 rounded-3xl p-2.5 mb-6 animate-battery-glow"
              style={{
                backgroundColor: "oklch(0.13 0.05 250)",
              }}
            >
              {/* Battery terminal */}
              <div
                className="w-12 h-3.5 rounded-t-xl mx-auto -mt-3.5 mb-1"
                style={{
                  backgroundColor: "oklch(0.22 0.05 250)",
                  border: "1.5px solid oklch(0.72 0.17 75 / 0.3)",
                  borderBottom: "none",
                }}
              />

              {/* Battery body */}
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  height: "240px",
                  backgroundColor: "oklch(0.09 0.04 250)",
                  border: "2px solid oklch(0.72 0.17 75 / 0.4)",
                }}
              >
                {/* Fill */}
                <div
                  className="absolute bottom-0 left-0 right-0 rounded-xl animate-battery-fill"
                  style={{
                    height: "73%",
                    background:
                      "linear-gradient(to top, oklch(0.55 0.17 75), oklch(0.70 0.18 75), oklch(0.80 0.16 82))",
                    animation:
                      "battery-fill 1.5s ease-out forwards, pulse-glow 2.5s ease-in-out 1.5s infinite",
                  }}
                >
                  {/* Horizontal shine bands */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "repeating-linear-gradient(0deg, transparent, transparent 18px, oklch(1 0 0 / 0.04) 18px, oklch(1 0 0 / 0.04) 20px)",
                    }}
                  />
                  {/* Vertical shine */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background:
                        "linear-gradient(to right, transparent 0%, white 40%, transparent 100%)",
                    }}
                  />
                </div>

                {/* Percentage overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display font-black text-4xl"
                    style={{
                      color: "white",
                      textShadow:
                        "0 0 20px oklch(0.72 0.17 75), 0 2px 8px oklch(0.10 0.04 250)",
                    }}
                  >
                    73%
                  </span>
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="text-center">
              <div
                className="font-display font-black text-2xl mb-1"
                style={{ color: "oklch(0.15 0.05 250)" }}
              >
                Energy Remaining: 73%
              </div>
              <div
                className="text-base font-semibold"
                style={{ color: "oklch(0.4 0.03 240)" }}
              >
                Time to Peak Recovery: 4h 20m
              </div>
            </div>
          </div>

          {/* Right card — Streak */}
          <div
            className="rounded-3xl p-6 order-3"
            style={{
              backgroundColor: "oklch(1 0 0)",
              boxShadow: "0 4px 24px oklch(0.15 0.05 250 / 0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Flame
                className="w-5 h-5"
                style={{ color: "oklch(0.72 0.17 75)" }}
              />
              <h3
                className="font-display font-bold text-lg"
                style={{ color: "oklch(0.15 0.05 250)" }}
              >
                Streak
              </h3>
            </div>
            <div className="text-center py-4">
              <div
                className="font-display font-black text-5xl mb-2"
                style={{
                  color: "oklch(0.72 0.17 75)",
                  textShadow: "0 0 20px oklch(0.72 0.17 75 / 0.4)",
                }}
              >
                7
              </div>
              <div
                className="text-sm font-semibold mb-4"
                style={{ color: "oklch(0.4 0.03 240)" }}
              >
                Consecutive Training Days
              </div>
              <div className="flex justify-center gap-1.5">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day, i) => (
                    <div key={day} className="flex flex-col items-center gap-1">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor:
                            i < 7
                              ? "oklch(0.72 0.17 75 / 0.2)"
                              : "oklch(0.88 0.015 240)",
                          color:
                            i < 7
                              ? "oklch(0.55 0.17 75)"
                              : "oklch(0.6 0.03 240)",
                          border:
                            i < 7
                              ? "1px solid oklch(0.72 0.17 75 / 0.4)"
                              : "1px solid oklch(0.88 0.015 240)",
                        }}
                      >
                        {day.charAt(0)}
                      </div>
                      {i < 7 && (
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: "oklch(0.72 0.17 75)" }}
                        />
                      )}
                    </div>
                  ),
                )}
              </div>
            </div>
            <div
              className="mt-4 pt-4 text-sm font-semibold text-center"
              style={{
                borderTop: "1px solid oklch(0.88 0.015 240)",
                color: "oklch(0.55 0.17 75)",
              }}
            >
              🔥 Keep it up — 3 days to new PR!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
