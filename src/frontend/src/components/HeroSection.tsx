import { Button } from "@/components/ui/button";
import { ChevronDown, Upload } from "lucide-react";

interface HeroSectionProps {
  onUploadClick: () => void;
}

export default function HeroSection({ onUploadClick }: HeroSectionProps) {
  const handleScrollToHowItWorks = () => {
    const el = document.getElementById("howitworks");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.12 0.04 240) 0%, oklch(0.10 0.06 250) 40%, oklch(0.08 0.07 255) 100%)",
      }}
    >
      {/* Background athlete image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/assets/generated/athlete-scan.dim_1400x900.jpg"
          alt="Athlete being scanned by AI"
          className="w-full h-full object-cover object-center opacity-30"
          style={{ mixBlendMode: "luminosity" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.12 0.04 240 / 0.3) 0%, oklch(0.10 0.06 250 / 0.7) 60%, oklch(0.10 0.06 250) 100%)",
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(oklch(0.67 0.19 240 / 0.3) 1px, transparent 1px),
                            linear-gradient(90deg, oklch(0.67 0.19 240 / 0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated scan lines — primary + secondary pass */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Primary scan: hot core + glow corona */}
        <div
          className="absolute left-0 right-0 animate-scan-line"
          style={{ height: "3px" }}
        >
          {/* Outer feather */}
          <div
            className="absolute inset-x-0 -top-5 bottom-0"
            style={{
              background:
                "linear-gradient(to right, transparent 5%, oklch(0.67 0.19 240 / 0.18) 30%, oklch(0.67 0.19 240 / 0.22) 50%, oklch(0.67 0.19 240 / 0.18) 70%, transparent 95%)",
              height: "48px",
              marginTop: "-22px",
              filter: "blur(8px)",
            }}
          />
          {/* Mid glow */}
          <div
            className="absolute inset-x-0"
            style={{
              background:
                "linear-gradient(to right, transparent 5%, oklch(0.67 0.19 240 / 0.55) 30%, oklch(0.67 0.19 240 / 0.75) 50%, oklch(0.67 0.19 240 / 0.55) 70%, transparent 95%)",
              height: "8px",
              marginTop: "-2.5px",
              filter: "blur(2px)",
            }}
          />
          {/* Hot center */}
          <div
            className="absolute inset-x-0 inset-y-0"
            style={{
              background:
                "linear-gradient(to right, transparent 8%, oklch(0.85 0.12 240 / 0.9) 35%, oklch(0.95 0.08 240) 50%, oklch(0.85 0.12 240 / 0.9) 65%, transparent 92%)",
            }}
          />
        </div>
        {/* Secondary scan: offset, lower opacity */}
        <div
          className="absolute left-0 right-0 animate-scan-line-b"
          style={{ height: "2px" }}
        >
          <div
            className="absolute inset-x-0"
            style={{
              background:
                "linear-gradient(to right, transparent 10%, oklch(0.67 0.19 240 / 0.3) 35%, oklch(0.67 0.19 240 / 0.5) 50%, oklch(0.67 0.19 240 / 0.3) 65%, transparent 90%)",
              height: "6px",
              marginTop: "-2px",
              filter: "blur(1px)",
            }}
          />
          <div
            className="absolute inset-x-0 inset-y-0"
            style={{
              background:
                "linear-gradient(to right, transparent 10%, oklch(0.75 0.15 240 / 0.6) 35%, oklch(0.80 0.12 240 / 0.8) 50%, oklch(0.75 0.15 240 / 0.6) 65%, transparent 90%)",
            }}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-sm font-semibold"
          style={{
            backgroundColor: "oklch(0.67 0.19 240 / 0.15)",
            border: "1px solid oklch(0.67 0.19 240 / 0.4)",
            color: "oklch(0.67 0.19 240)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "oklch(0.67 0.19 240)" }}
          />
          AI-Powered Performance Analysis
        </div>

        {/* Headline */}
        <h1
          className="font-display font-black text-white leading-[0.92] tracking-tight mb-8"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 7rem)",
            textShadow:
              "0 0 80px oklch(0.67 0.19 240 / 0.25), 0 2px 40px oklch(0.10 0.06 250 / 0.8)",
          }}
        >
          Train Like a Pro.
          <br />
          <span
            className="headline-accent"
            style={{
              color: "oklch(0.67 0.19 240)",
              filter: "drop-shadow(0 0 24px oklch(0.67 0.19 240 / 0.5))",
            }}
          >
            Think Like a Machine.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-white/60 max-w-xl mx-auto mb-14 leading-relaxed font-medium tracking-wide">
          AI-powered movement analysis for the next generation of champions.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            data-ocid="hero.primary_button"
            onClick={onUploadClick}
            size="lg"
            className="w-full sm:w-auto text-white font-black text-lg rounded-2xl px-10 h-14 transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: "oklch(0.65 0.22 35)",
              boxShadow:
                "0 0 25px oklch(0.65 0.22 35 / 0.5), 0 4px 24px oklch(0.65 0.22 35 / 0.3)",
            }}
          >
            <Upload className="w-5 h-5 mr-2" />
            Upload Your Play
          </Button>

          <button
            type="button"
            data-ocid="hero.secondary_button"
            onClick={handleScrollToHowItWorks}
            className="flex items-center gap-2 text-white/70 hover:text-white text-lg font-semibold transition-colors duration-200"
          >
            See How It Works
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "50K+", label: "Athletes Analyzed" },
            { value: "98%", label: "Accuracy Rate" },
            { value: "120+", label: "Sports Supported" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl md:text-3xl font-display font-black mb-1"
                style={{ color: "oklch(0.72 0.17 75)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-white/50 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade — bleeds into soft-sand How It Works */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, oklch(0.97 0.015 75) 100%)",
        }}
      />
    </section>
  );
}
