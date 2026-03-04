import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  FileVideo,
  Film,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import {
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  useCallback,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import type { UploadedVideo } from "../App";
import { ExternalBlob } from "../backend";
import { useActor } from "../hooks/useActor";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  onVideoUploaded: (video: UploadedVideo) => void;
}

const SPORT_OPTIONS = [
  "Soccer",
  "Basketball",
  "Tennis",
  "Athletics",
  "Swimming",
  "Other",
];

type UploadState = "idle" | "loading" | "success" | "error";

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadModal({
  open,
  onClose,
  onVideoUploaded,
}: UploadModalProps) {
  const { actor } = useActor();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [athleteName, setAthleteName] = useState("");
  const [sportType, setSportType] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadState, setUploadState] = useState<UploadState>("idle");

  const resetForm = useCallback(() => {
    setSelectedFile(null);
    setAthleteName("");
    setSportType("");
    setUploadProgress(0);
    setUploadState("idle");
    setDragOver(false);
  }, []);

  const handleClose = useCallback(() => {
    if (uploadState !== "loading") {
      resetForm();
      onClose();
    }
  }, [uploadState, resetForm, onClose]);

  const validateFile = useCallback((file: File): boolean => {
    const validTypes = [
      "video/mp4",
      "video/quicktime",
      "video/x-msvideo",
      "video/avi",
    ];
    if (
      !validTypes.includes(file.type) &&
      !file.name.match(/\.(mp4|mov|avi)$/i)
    ) {
      toast.error("Please upload a video file (MP4, MOV, or AVI)");
      return false;
    }
    if (file.size > 500 * 1024 * 1024) {
      toast.error("File size must be under 500MB");
      return false;
    }
    return true;
  }, []);

  const handleFileSelect = useCallback(
    (file: File) => {
      if (validateFile(file)) {
        setSelectedFile(file);
      }
    },
    [validateFile],
  );

  const handleDrop = useCallback(
    (e: DragEvent<HTMLElement>) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect],
  );

  const handleDragOver = useCallback((e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect],
  );

  const handleSubmit = useCallback(async () => {
    if (!selectedFile) {
      toast.error("Please select a video file");
      return;
    }
    if (!athleteName.trim()) {
      toast.error("Please enter the athlete name");
      return;
    }
    if (!sportType) {
      toast.error("Please select a sport type");
      return;
    }
    if (!actor) {
      toast.error("Connection error. Please try again.");
      return;
    }

    setUploadState("loading");
    setUploadProgress(0);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(Math.round(pct));
      });

      const videoId = await actor.submitVideo(
        athleteName.trim(),
        sportType,
        blob,
      );

      setUploadProgress(100);
      setUploadState("success");

      onVideoUploaded({
        id: videoId,
        name: selectedFile.name,
        size: selectedFile.size,
        sport: sportType,
        uploadedAt: new Date(),
      });

      toast.success("Video submitted for analysis!");

      setTimeout(() => {
        resetForm();
        onClose();
      }, 2500);
    } catch (err) {
      console.error("Upload failed:", err);
      setUploadState("error");
      toast.error("Upload failed. Please try again.");
      setTimeout(() => setUploadState("idle"), 2000);
    }
  }, [
    selectedFile,
    athleteName,
    sportType,
    actor,
    onVideoUploaded,
    resetForm,
    onClose,
  ]);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-lg w-full rounded-3xl border-0 p-0 overflow-hidden"
        style={{ backgroundColor: "oklch(0.12 0.04 240)" }}
      >
        {/* Header */}
        <div
          className="px-8 pt-8 pb-6"
          style={{ borderBottom: "1px solid oklch(0.25 0.05 240)" }}
        >
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: "oklch(0.65 0.22 35 / 0.2)",
                  border: "1px solid oklch(0.65 0.22 35 / 0.4)",
                }}
              >
                <Film
                  className="w-5 h-5"
                  style={{ color: "oklch(0.65 0.22 35)" }}
                />
              </div>
              <div>
                <DialogTitle className="text-xl font-display font-black text-white">
                  Upload Your Play
                </DialogTitle>
                <DialogDescription style={{ color: "oklch(0.55 0.05 240)" }}>
                  Drop your footage and let AI do the rest
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-6">
          {/* Success state */}
          {uploadState === "success" ? (
            <div
              data-ocid="upload.success_state"
              className="flex flex-col items-center justify-center py-10 gap-4 animate-fade-in"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "oklch(0.67 0.19 240 / 0.15)",
                  border: "2px solid oklch(0.67 0.19 240 / 0.4)",
                }}
              >
                <CheckCircle2
                  className="w-10 h-10"
                  style={{ color: "oklch(0.67 0.19 240)" }}
                />
              </div>
              <div className="text-center">
                <h3 className="font-display font-black text-xl text-white mb-2">
                  Your video is being analyzed!
                </h3>
                <p style={{ color: "oklch(0.55 0.05 240)" }}>
                  We'll have your Pro Report ready soon.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Drop zone */}
              <label
                data-ocid="upload.dropzone"
                htmlFor="video-file-input"
                className="relative rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer block"
                style={{
                  borderColor: dragOver
                    ? "oklch(0.67 0.19 240)"
                    : selectedFile
                      ? "oklch(0.65 0.22 35 / 0.6)"
                      : "oklch(0.3 0.05 240)",
                  backgroundColor: dragOver
                    ? "oklch(0.67 0.19 240 / 0.05)"
                    : "oklch(0.10 0.04 250 / 0.5)",
                }}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <input
                  ref={fileInputRef}
                  id="video-file-input"
                  type="file"
                  accept="video/mp4,video/quicktime,video/x-msvideo,.mp4,.mov,.avi"
                  className="sr-only"
                  onChange={handleInputChange}
                />

                <div className="flex flex-col items-center justify-center p-8 text-center">
                  {selectedFile ? (
                    <div className="flex items-center gap-3">
                      <FileVideo
                        className="w-8 h-8 flex-shrink-0"
                        style={{ color: "oklch(0.65 0.22 35)" }}
                      />
                      <div className="text-left">
                        <p className="font-semibold text-white text-sm truncate max-w-[220px]">
                          {selectedFile.name}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "oklch(0.55 0.05 240)" }}
                        >
                          {formatBytes(selectedFile.size)}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="ml-auto p-1 rounded-lg hover:bg-white/10 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFile(null);
                        }}
                      >
                        <X
                          className="w-4 h-4"
                          style={{ color: "oklch(0.55 0.05 240)" }}
                        />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload
                        className="w-10 h-10 mb-3"
                        style={{ color: "oklch(0.5 0.05 240)" }}
                      />
                      <p className="font-semibold text-white mb-1">
                        Drop your video here or{" "}
                        <span style={{ color: "oklch(0.67 0.19 240)" }}>
                          click to browse
                        </span>
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.45 0.05 240)" }}
                      >
                        MP4, MOV, AVI — up to 500MB
                      </p>
                    </>
                  )}
                </div>
              </label>

              {/* Form fields */}
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-white">
                    Athlete Name
                  </Label>
                  <Input
                    data-ocid="upload.input"
                    placeholder="Enter athlete name"
                    value={athleteName}
                    onChange={(e) => setAthleteName(e.target.value)}
                    className="rounded-xl h-11 text-white placeholder:text-white/40 border-0 font-medium"
                    style={{
                      backgroundColor: "oklch(0.10 0.04 250)",
                      outline: "1px solid oklch(0.3 0.05 240)",
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-white">
                    Sport Type
                  </Label>
                  <Select value={sportType} onValueChange={setSportType}>
                    <SelectTrigger
                      data-ocid="upload.select"
                      className="rounded-xl h-11 text-white border-0 font-medium"
                      style={{
                        backgroundColor: "oklch(0.10 0.04 250)",
                        outline: "1px solid oklch(0.3 0.05 240)",
                      }}
                    >
                      <SelectValue placeholder="Select sport type" />
                    </SelectTrigger>
                    <SelectContent
                      style={{
                        backgroundColor: "oklch(0.15 0.05 250)",
                        borderColor: "oklch(0.25 0.05 240)",
                      }}
                    >
                      {SPORT_OPTIONS.map((sport) => (
                        <SelectItem
                          key={sport}
                          value={sport}
                          className="text-white focus:bg-white/10"
                        >
                          {sport}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Upload progress */}
              {uploadState === "loading" && (
                <div data-ocid="upload.loading_state" className="space-y-2">
                  <div
                    className="flex justify-between text-xs font-semibold"
                    style={{ color: "oklch(0.67 0.19 240)" }}
                  >
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: "oklch(0.2 0.04 240)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${uploadProgress}%`,
                        background:
                          "linear-gradient(to right, oklch(0.55 0.19 240), oklch(0.67 0.19 240))",
                        boxShadow: "0 0 8px oklch(0.67 0.19 240 / 0.6)",
                      }}
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {uploadState !== "success" && (
          <div
            className="px-8 pb-8 flex gap-3"
            style={{ borderTop: "1px solid oklch(0.20 0.04 240)" }}
          >
            <Button
              data-ocid="upload.close_button"
              variant="ghost"
              className="flex-1 h-12 rounded-xl font-semibold text-white/70 hover:text-white hover:bg-white/10"
              onClick={handleClose}
              disabled={uploadState === "loading"}
            >
              Cancel
            </Button>
            <Button
              data-ocid="upload.submit_button"
              className="flex-1 h-12 rounded-xl font-black text-white transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: "oklch(0.65 0.22 35)",
                boxShadow: "0 0 20px oklch(0.65 0.22 35 / 0.4)",
              }}
              onClick={handleSubmit}
              disabled={uploadState === "loading" || !selectedFile}
            >
              {uploadState === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Analyze My Performance
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
