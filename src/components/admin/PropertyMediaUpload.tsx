import { useState, useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Upload, X, Star, GripVertical, Image as ImageIcon, Film } from "lucide-react";

interface UploadedFile {
  url: string;
  name: string;
  type: "image" | "video";
}

interface PropertyMediaUploadProps {
  propertyId: string;
  mainImage: string;
  galleryImages: string[];
  onMainImageChange: (url: string) => void;
  onGalleryImagesChange: (urls: string[]) => void;
}

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const VIDEO_TYPES = ["video/mp4", "video/quicktime"];
const ALL_TYPES = [...IMAGE_TYPES, ...VIDEO_TYPES];
const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB

export function PropertyMediaUpload({
  propertyId,
  mainImage,
  galleryImages,
  onMainImageChange,
  onGalleryImagesChange,
}: PropertyMediaUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const allFiles: UploadedFile[] = [
    ...(mainImage ? [{ url: mainImage, name: "Main Image", type: "image" as const }] : []),
    ...galleryImages.map((url, i) => ({
      url,
      name: `Gallery ${i + 1}`,
      type: (url.match(/\.(mp4|mov)$/i) ? "video" : "image") as "image" | "video",
    })),
  ];

  const uploadFile = async (file: File): Promise<string | null> => {
    const isVideo = VIDEO_TYPES.includes(file.type);
    const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;

    if (file.size > maxSize) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: `${file.name} exceeds ${isVideo ? "50MB" : "10MB"} limit.`,
      });
      return null;
    }

    const timestamp = Date.now();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${propertyId}/${timestamp}_${safeName}`;

    const { error } = await supabase.storage
      .from("property-media")
      .upload(path, file, { upsert: false });

    if (error) {
      toast({ variant: "destructive", title: "Upload failed", description: error.message });
      return null;
    }

    const { data: urlData } = supabase.storage
      .from("property-media")
      .getPublicUrl(path);

    return urlData.publicUrl;
  };

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      const validFiles = Array.from(files).filter((f) => ALL_TYPES.includes(f.type));
      if (validFiles.length === 0) {
        toast({ variant: "destructive", title: "Invalid file type", description: "Use JPG, PNG, WebP, MP4 or MOV." });
        return;
      }

      setUploading(true);
      setProgress(0);

      const urls: string[] = [];
      for (let i = 0; i < validFiles.length; i++) {
        const url = await uploadFile(validFiles[i]);
        if (url) urls.push(url);
        setProgress(Math.round(((i + 1) / validFiles.length) * 100));
      }

      if (urls.length > 0) {
        if (!mainImage) {
          onMainImageChange(urls[0]);
          onGalleryImagesChange([...galleryImages, ...urls.slice(1)]);
        } else {
          onGalleryImagesChange([...galleryImages, ...urls]);
        }
      }

      setUploading(false);
      setProgress(0);
    },
    [mainImage, galleryImages, propertyId, onMainImageChange, onGalleryImagesChange, toast]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const setAsMain = (url: string) => {
    const newGallery = [mainImage, ...galleryImages].filter((u) => u && u !== url);
    onMainImageChange(url);
    onGalleryImagesChange(newGallery);
  };

  const removeFile = async (url: string) => {
    // Extract path from URL
    const match = url.match(/property-media\/(.+)$/);
    if (match) {
      await supabase.storage.from("property-media").remove([match[1]]);
    }

    if (url === mainImage) {
      const next = galleryImages[0] || "";
      onMainImageChange(next);
      onGalleryImagesChange(galleryImages.slice(1));
    } else {
      onGalleryImagesChange(galleryImages.filter((u) => u !== url));
    }
  };

  const isVideo = (url: string) => /\.(mp4|mov)$/i.test(url);

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 cursor-pointer transition-colors ${
          dragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50"
        }`}
      >
        <Upload className="h-8 w-8 text-muted-foreground" />
        <div className="text-center">
          <p className="font-medium text-foreground">Drop files here or click to browse</p>
          <p className="text-sm text-muted-foreground">
            Images (JPG, PNG, WebP — max 10MB) · Videos (MP4, MOV — max 50MB)
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={ALL_TYPES.join(",")}
        multiple
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />

      {uploading && (
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Uploading… {progress}%</p>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      {/* File grid */}
      {allFiles.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {allFiles.map((file, idx) => (
            <div
              key={file.url}
              className={`group relative rounded-lg border overflow-hidden aspect-square ${
                file.url === mainImage ? "ring-2 ring-primary" : "border-border"
              }`}
            >
              {file.type === "video" ? (
                <div className="flex items-center justify-center h-full bg-muted">
                  <Film className="h-10 w-10 text-muted-foreground" />
                </div>
              ) : (
                <img
                  src={file.url}
                  alt={file.name}
                  className="h-full w-full object-cover"
                />
              )}

              {/* Main image badge */}
              {file.url === mainImage && (
                <div className="absolute top-1 left-1 bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded font-medium">
                  Main
                </div>
              )}

              {/* Hover actions */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {file.url !== mainImage && file.type === "image" && (
                  <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8"
                    onClick={(e) => { e.stopPropagation(); setAsMain(file.url); }}
                    title="Set as main"
                  >
                    <Star className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  className="h-8 w-8"
                  onClick={(e) => { e.stopPropagation(); removeFile(file.url); }}
                  title="Remove"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
