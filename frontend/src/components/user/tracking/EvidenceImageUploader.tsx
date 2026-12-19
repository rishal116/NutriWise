
"use client";

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import type { Area, Point } from "react-easy-crop";
import { X, Loader2, Upload } from "lucide-react";

interface EvidenceImageUploaderProps {
  onClose: () => void;
  onUploadSuccess: (url: string) => void;
  uploadImage: (file: File) => Promise<{ url: string }>;
}

export default function EvidenceImageUploader({
  onClose,
  onUploadSuccess,
  uploadImage,
}: EvidenceImageUploaderProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(
    null,
  );
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB.");
      return;
    }

    setError(null);
    setCroppedAreaPixels(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageSrc(reader.result);
      }
    };

    reader.onerror = () => {
      setError("Failed to read the selected image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const onCropComplete = useCallback(
    (_: Area, croppedPixels: Area) => {
      setCroppedAreaPixels(croppedPixels);
    },
    [],
  );

  const handleUpload = async () => {
    if (!imageSrc || !croppedAreaPixels || isUploading) return;

    setIsUploading(true);
    setError(null);

    try {
      const image = new Image();
      image.src = imageSrc;

      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Failed to load image."));
      });

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(croppedAreaPixels.width);
      canvas.height = Math.round(croppedAreaPixels.height);

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Unable to process the selected image.");
      }

      context.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        canvas.width,
        canvas.height,
      );

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) {
              resolve(result);
            } else {
              reject(new Error("Failed to crop the selected image."));
            }
          },
          "image/jpeg",
          0.9,
        );
      });

      const file = new File([blob], "evidence.jpg", {
        type: "image/jpeg",
      });

      const response = await uploadImage(file);

      onUploadSuccess(response.url);
      onClose();
    } catch (error) {
      console.error("Evidence photo upload failed:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to upload image. Please try again.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-emerald-50 p-4">
          <h3 className="font-bold text-emerald-900">Add Evidence Photo</h3>

          <button
            type="button"
            onClick={onClose}
            disabled={isUploading}
            className="text-slate-500 transition-colors hover:text-slate-700 disabled:opacity-50"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {error && (
            <p className="mb-4 text-sm font-semibold text-rose-600">
              {error}
            </p>
          )}

          {!imageSrc ? (
            <div className="rounded-xl border-2 border-dashed border-emerald-200 p-12 text-center">
              <input
                type="file"
                id="evidenceFileInput"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />

              <label
                htmlFor="evidenceFileInput"
                className="flex cursor-pointer flex-col items-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Upload size={30} />
                </div>

                <span className="font-medium text-slate-700">
                  Tap to take or choose a photo
                </span>

                <span className="mt-1 text-sm text-slate-400">
                  PNG, JPG up to 5MB
                </span>
              </label>
            </div>
          ) : (
            <>
              <div className="relative h-80 w-full overflow-hidden rounded-lg bg-slate-900">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={4 / 3}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                />
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-500">Zoom</span>

                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={0.1}
                    value={zoom}
                    onChange={(event) => setZoom(Number(event.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-emerald-100 accent-emerald-600"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setImageSrc(null);
                      setCroppedAreaPixels(null);
                      setError(null);
                    }}
                    disabled={isUploading}
                    className="flex-1 rounded-xl py-2.5 font-medium text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50"
                  >
                    Replace
                  </button>

                  <button
                    type="button"
                    onClick={handleUpload}
                    disabled={isUploading || !croppedAreaPixels}
                    className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-emerald-700 py-2.5 font-bold text-white shadow-xs transition-all hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Uploading...
                      </>
                    ) : (
                      "Add to Evidence"
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
