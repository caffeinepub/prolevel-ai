import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { SiX } from "react-icons/si";

export default function CreatorSection() {
  return (
    <section
      id="creator"
      className="pt-0 pb-32 px-4 relative overflow-hidden"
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

      <div className="max-w-5xl mx-auto relative z-10">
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
            The Team
          </div>
          <h2
            className="font-display font-black text-5xl md:text-6xl mb-4"
            style={{ color: "oklch(0.15 0.05 250)" }}
          >
            Meet the Creator
          </h2>
        </div>

        {/* Profile card */}
        <div
          className="max-w-2xl mx-auto rounded-3xl p-10 text-center"
          style={{
            backgroundColor: "oklch(1 0 0)",
            boxShadow: "0 8px 48px oklch(0.15 0.05 250 / 0.1)",
          }}
        >
          {/* Avatar */}
          <div
            className="w-28 h-28 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-display font-black"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.67 0.19 240), oklch(0.55 0.22 260))",
              color: "white",
              boxShadow: "0 0 30px oklch(0.67 0.19 240 / 0.4)",
            }}
          >
            AR
          </div>

          {/* Name + Title */}
          <h3
            className="font-display font-black text-3xl mb-2"
            style={{ color: "oklch(0.15 0.05 250)" }}
          >
            Alex Rivera
          </h3>
          <div
            className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-6"
            style={{
              backgroundColor: "oklch(0.67 0.19 240 / 0.1)",
              color: "oklch(0.45 0.19 240)",
              border: "1px solid oklch(0.67 0.19 240 / 0.3)",
            }}
          >
            Founder & Performance Scientist
          </div>

          {/* Bio */}
          <p
            className="text-base leading-relaxed mb-8 max-w-xl mx-auto"
            style={{ color: "oklch(0.4 0.03 240)" }}
          >
            Former professional sprinter turned AI researcher. Built ProLevel AI
            to give every young athlete access to the same cutting-edge analysis
            tools used by Olympic training centers. If you can film it, we can
            analyze it.
          </p>

          {/* Contact row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="mailto:hello@prolevel.ai"
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-80"
              style={{ color: "oklch(0.45 0.19 240)" }}
            >
              <Mail className="w-4 h-4" />
              hello@prolevel.ai
            </a>
            <span
              className="hidden sm:block w-1 h-1 rounded-full"
              style={{ backgroundColor: "oklch(0.7 0.03 240)" }}
            />
            <a
              href="https://x.com/ProLevelAI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-80"
              style={{ color: "oklch(0.45 0.19 240)" }}
            >
              <SiX className="w-4 h-4" />
              @ProLevelAI
            </a>
          </div>

          {/* CTA */}
          <Button
            data-ocid="creator.button"
            size="lg"
            className="text-white font-bold rounded-xl px-8 h-12 transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: "oklch(0.65 0.22 35)",
              boxShadow: "0 0 20px oklch(0.65 0.22 35 / 0.4)",
            }}
            onClick={() => {
              window.location.href = "mailto:hello@prolevel.ai";
            }}
          >
            <Mail className="w-4 h-4 mr-2" />
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  );
}
