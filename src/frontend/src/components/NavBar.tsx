import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Home,
  Info,
  LayoutDashboard,
  Menu,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import type { AppSection } from "../App";

interface NavBarProps {
  currentSection: AppSection;
  onSectionChange: (section: AppSection) => void;
  onUploadClick: () => void;
}

const navItems: {
  id: AppSection;
  label: string;
  icon: typeof Home;
  href: string;
}[] = [
  { id: "home", label: "Home", icon: Home, href: "#hero" },
  { id: "upload", label: "Upload", icon: Upload, href: "#howitworks" },
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "#energybar",
  },
  { id: "about", label: "About", icon: Info, href: "#creator" },
];

export default function NavBar({
  currentSection,
  onSectionChange,
  onUploadClick,
}: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item: (typeof navItems)[0]) => {
    onSectionChange(item.id);
    setMobileOpen(false);
    const el = document.querySelector(item.href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-deep-navy/95 backdrop-blur-md border-b border-white/10"
      style={{ backgroundColor: "oklch(0.15 0.05 250 / 0.95)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: "oklch(0.67 0.19 240 / 0.2)",
                border: "1px solid oklch(0.67 0.19 240 / 0.4)",
              }}
            >
              <Zap
                className="w-5 h-5 text-sky-blue"
                style={{ color: "oklch(0.67 0.19 240)" }}
              />
            </div>
            <span
              className="text-xl font-display font-black tracking-tight text-sky-blue"
              style={{ color: "oklch(0.67 0.19 240)" }}
            >
              ProLevel <span className="text-white">AI</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item, i) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  data-ocid={`nav.link.${i + 1}`}
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-sky-blue bg-white/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                  style={isActive ? { color: "oklch(0.67 0.19 240)" } : {}}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* CTA + Mobile */}
          <div className="flex items-center gap-3">
            <Button
              onClick={onUploadClick}
              className="hidden sm:flex text-white font-semibold rounded-xl px-5 h-9"
              style={{
                backgroundColor: "oklch(0.65 0.22 35)",
                boxShadow: "0 0 12px oklch(0.65 0.22 35 / 0.35)",
              }}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Play
            </Button>

            <button
              type="button"
              data-ocid="nav.toggle"
              className="md:hidden text-white/70 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="w-72"
          style={{
            backgroundColor: "oklch(0.12 0.04 240)",
            borderColor: "oklch(0.25 0.05 240)",
          }}
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Zap
                className="w-5 h-5"
                style={{ color: "oklch(0.67 0.19 240)" }}
              />
              <span
                className="font-display font-black"
                style={{ color: "oklch(0.67 0.19 240)" }}
              >
                ProLevel AI
              </span>
            </SheetTitle>
          </SheetHeader>
          <div className="mt-8 flex flex-col gap-2">
            {navItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  type="button"
                  key={item.id}
                  data-ocid={`nav.link.${i + 1}`}
                  onClick={() => handleNavClick(item)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-left"
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "oklch(0.67 0.19 240)" }}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div
              className="mt-4 pt-4"
              style={{ borderTop: "1px solid oklch(0.25 0.05 240)" }}
            >
              <Button
                onClick={() => {
                  onUploadClick();
                  setMobileOpen(false);
                }}
                className="w-full text-white font-semibold rounded-xl h-12"
                style={{ backgroundColor: "oklch(0.65 0.22 35)" }}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Your Play
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
