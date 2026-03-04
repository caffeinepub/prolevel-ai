import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useCallback, useState } from "react";
import CreatorSection from "./components/CreatorSection";
import EnergyBarSection from "./components/EnergyBarSection";
import Footer from "./components/Footer";
import HeatmapSection from "./components/HeatmapSection";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import NavBar from "./components/NavBar";
import ProMirrorSection from "./components/ProMirrorSection";
import UploadModal from "./components/UploadModal";

export type AppSection = "home" | "upload" | "dashboard" | "about";

export interface UploadedVideo {
  id: string;
  name: string;
  size: number;
  sport: string;
  uploadedAt: Date;
}

export default function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>("home");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [_uploadedVideos, setUploadedVideos] = useState<UploadedVideo[]>([]);

  const openUploadModal = useCallback(() => setUploadModalOpen(true), []);
  const closeUploadModal = useCallback(() => setUploadModalOpen(false), []);

  const onVideoUploaded = useCallback((video: UploadedVideo) => {
    setUploadedVideos((prev) => [video, ...prev]);
  }, []);

  return (
    <TooltipProvider>
      <div className="min-h-screen font-body">
        <NavBar
          currentSection={currentSection}
          onSectionChange={setCurrentSection}
          onUploadClick={openUploadModal}
        />

        <main>
          <HeroSection onUploadClick={openUploadModal} />
          <HowItWorksSection />
          <ProMirrorSection />
          <EnergyBarSection />
          <HeatmapSection />
          <CreatorSection />
        </main>

        <Footer />

        <UploadModal
          open={uploadModalOpen}
          onClose={closeUploadModal}
          onVideoUploaded={onVideoUploaded}
        />

        <Toaster />
      </div>
    </TooltipProvider>
  );
}
