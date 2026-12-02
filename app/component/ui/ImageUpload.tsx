"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, X, Loader2, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: "packages" | "trips" | "gallery" | "blog" | "destinations" | "avatars" | "reviews" | "general";
  label?: string;
  required?: boolean;
  aspectRatio?: "video" | "square" | "wide";
  helperText?: string;
}

const MAX_SIZE_MB = 5;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

export default function ImageUpload({
  value,
  onChange,
  folder = "general",
  label = "Upload Image",
  required = false,
  aspectRatio = "video",
  helperText = "JPG, PNG, or WebP format. Maximum 5 MB.",
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      return "Unsupported image format. Please use JPG, JPEG, PNG, or WebP.";
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return `File is too large (${(file.size / (1024 * 1024)).toFixed(1)} MB). Maximum limit is ${MAX_SIZE_MB} MB.`;
    }
    return null;
  };

  const handleFileUpload = async (file: File) => {
    const error = validateFile(file);
    if (error) {
      setErrorMessage(error);
      return;
    }

    setErrorMessage(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to upload image to server.");
      }

      onChange(data.url);
    } catch (err: any) {
      console.error("Upload error:", err);
      setErrorMessage(err.message || "An error occurred while uploading image. Please try again.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
    setErrorMessage(null);
  };

  const aspectClass =
    aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "wide"
      ? "aspect-21/9"
      : "aspect-16/9";

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-secondary-800 dark:text-slate-200">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        {value && !isUploading && (
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Saved
          </span>
        )}
      </div>

      {/* Upload Zone / Preview Card */}
      <div
        onClick={() => !isUploading && fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`group relative overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${aspectClass} ${
          isDragging
            ? "border-primary-500 bg-primary-50/50 dark:bg-primary-500/15 scale-[0.99]"
            : value
            ? "border-secondary-200 dark:border-slate-700 bg-secondary-900"
            : "border-dashed border-secondary-300 dark:border-slate-700 bg-secondary-50/60 dark:bg-slate-800/60 hover:border-primary-500 hover:bg-primary-50/30 dark:hover:bg-primary-500/10"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          onChange={handleFileChange}
          className="hidden"
          disabled={isUploading}
        />

        {value ? (
          /* Preview state */
          <div className="relative w-full h-full">
            <img
              src={value}
              alt="Uploaded photo preview"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-secondary-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-900 text-secondary-950 dark:text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" /> Replace Image
              </button>
              <button
                type="button"
                onClick={handleRemove}
                className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
          </div>
        ) : (
          /* Empty / Upload Prompt State */
          <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center">
            <div
              className={`p-3.5 rounded-2xl mb-3 transition-colors ${
                isDragging ? "bg-primary-500 text-secondary-950" : "bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm border border-secondary-200 dark:border-slate-700"
              }`}
            >
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold text-secondary-900 dark:text-slate-100 mb-1">
              {isDragging ? "Drop file here" : "Click to select file or drag here"}
            </p>
            <p className="text-[11px] text-secondary-500 dark:text-slate-400 max-w-xs">{helperText}</p>
          </div>
        )}

        {/* Loading Overlay */}
        {isUploading && (
          <div className="absolute inset-0 bg-secondary-950/80 backdrop-blur-xs flex flex-col items-center justify-center text-white z-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-400 mb-2" />
            <p className="text-xs font-bold tracking-wide">Uploading to storage...</p>
            <span className="text-[10px] text-secondary-300 mt-1">Please wait a moment</span>
          </div>
        )}
      </div>

      {/* Error Message Alert */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
