import { Zap } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Upload", href: "#hero" },
    { label: "Dashboard", href: "#energybar" },
    { label: "Pro-Mirror", href: "#promirror" },
  ],
  Resources: [
    { label: "Blog", href: "#" },
    { label: "Docs", href: "#" },
    { label: "Community", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "prolevel.ai";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="py-16 px-4"
      style={{ backgroundColor: "oklch(0.10 0.05 250)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Top grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: "oklch(0.67 0.19 240 / 0.2)",
                  border: "1px solid oklch(0.67 0.19 240 / 0.4)",
                }}
              >
                <Zap
                  className="w-5 h-5"
                  style={{ color: "oklch(0.67 0.19 240)" }}
                />
              </div>
              <span
                className="text-xl font-display font-black"
                style={{ color: "oklch(0.67 0.19 240)" }}
              >
                ProLevel <span className="text-white">AI</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "oklch(0.5 0.04 240)" }}
            >
              Train Smarter. Win Bigger.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: "oklch(0.5 0.05 240)" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-200 footer-link"
                      style={{ color: "oklch(0.65 0.04 240)" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{ backgroundColor: "oklch(0.2 0.04 240)" }}
        />

        {/* Bottom row */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm"
          style={{ color: "oklch(0.45 0.04 240)" }}
        >
          <span>© {year} ProLevel AI. All rights reserved.</span>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-white"
            style={{ color: "oklch(0.45 0.04 240)" }}
          >
            Built with ❤️ using{" "}
            <span style={{ color: "oklch(0.67 0.19 240)" }}>caffeine.ai</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
