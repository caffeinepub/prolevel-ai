import { ArrowRight, Camera, Cpu, Trophy } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Record",
    description:
      "Film your training session or match footage. Any camera, any device — we handle the rest.",
    accent: "oklch(0.67 0.19 240)",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Analyze",
    description:
      "Our AI breaks down every movement frame by frame — joint angles, footwork, balance, speed.",
    accent: "oklch(0.72 0.17 75)",
  },
  {
    number: "03",
    icon: Trophy,
    title: "Dominate",
    description:
      "Get your personal Pro Report with actionable drills and a comparison to elite benchmarks.",
    accent: "oklch(0.65 0.22 35)",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="howitworks"
      data-ocid="howitworks.section"
      className="pt-0 pb-36 px-4 relative overflow-hidden section-bleed-to-dark"
      style={{ backgroundColor: "oklch(0.97 0.015 75)" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.15 0.05 250) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center pt-28 mb-16">
          <div
            className="inline-block text-sm font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full mb-4"
            style={{
              backgroundColor: "oklch(0.67 0.19 240 / 0.1)",
              color: "oklch(0.45 0.19 240)",
              border: "1px solid oklch(0.67 0.19 240 / 0.3)",
            }}
          >
            Process
          </div>
          <h2
            className="font-display font-black text-5xl md:text-6xl mb-4"
            style={{ color: "oklch(0.15 0.05 250)" }}
          >
            How It Works
          </h2>
          <p
            className="text-lg max-w-xl mx-auto"
            style={{ color: "oklch(0.4 0.03 240)" }}
          >
            Three steps from footage to elite-level feedback. No technical
            knowledge required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line desktop */}
          <div
            className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 -translate-y-1/2 z-0"
            style={{
              background:
                "linear-gradient(to right, oklch(0.67 0.19 240), oklch(0.72 0.17 75))",
            }}
          />
          <div
            className="hidden md:block absolute top-16 left-2/3 right-0 h-0.5 -translate-y-1/2 z-0"
            style={{
              background:
                "linear-gradient(to right, oklch(0.72 0.17 75), oklch(0.65 0.22 35))",
            }}
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative z-10 group">
                <div
                  className="rounded-2xl p-8 h-full transition-all duration-300 hover:-translate-y-2"
                  style={{
                    backgroundColor: "oklch(1 0 0)",
                    boxShadow: "0 4px 24px oklch(0.15 0.05 250 / 0.08)",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${step.accent.replace(")", " / 0.1)")}`,
                      border: `2px solid ${step.accent.replace(")", " / 0.3)")}`,
                    }}
                  >
                    <Icon className="w-8 h-8" style={{ color: step.accent }} />
                  </div>

                  {/* Number */}
                  <div
                    className="font-display font-black text-5xl leading-none mb-3 opacity-20"
                    style={{ color: step.accent }}
                  >
                    {step.number}
                  </div>

                  {/* Content */}
                  <h3
                    className="font-display font-black text-2xl mb-3"
                    style={{ color: "oklch(0.15 0.05 250)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{ color: "oklch(0.4 0.03 240)" }}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <ArrowRight
                      className="w-6 h-6 rotate-90"
                      style={{ color: "oklch(0.67 0.19 240 / 0.5)" }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
