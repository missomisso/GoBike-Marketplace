import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ObjectUploaderProps {
  onUploadComplete: (objectPath: string) => void;
  onRemove?: () => void;
  currentImageUrl?: string;
  maxSizeMB?: number;
  acceptedTypes?: string[];
  className?: string;
}

export default function ObjectUploader({
  onUploadComplete,
  onRemove,
  currentImageUrl,
  maxSizeMB = 5,
  acceptedTypes = ["image/jpeg", "image/png", "image/webp"],
  className = "",
}: ObjectUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    currentImageUrl || null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!acceptedTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: `Please upload a ${acceptedTypes.join(", ")} file`,
        variant: "destructive",
      });
      return;
    }

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      toast({
        title: "File too large",
        description: `Please upload a file smaller than ${maxSizeMB}MB`,
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      // OWASP: Send file metadata to server for validation
      const fileSizeMB = file.size / (1024 * 1024);
      const uploadResponse = await apiRequest("POST", "/api/objects/upload", {
        contentType: file.type,
        fileSizeMB,
      });
      const uploadData = (await uploadResponse.json()) as { uploadURL: string; userId: string };

      await fetch(uploadData.uploadURL, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      const aclResponse = await apiRequest("PUT", "/api/listing-images", {
        imageURL: uploadData.uploadURL,
      });
      const aclData = (await aclResponse.json()) as { objectPath: string };

      setPreviewUrl(URL.createObjectURL(file));
      onUploadComplete(aclData.objectPath);

      toast({
        title: "Upload successful",
        description: "Your image has been uploaded",
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onRemove?.();
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes.join(",")}
        onChange={handleFileSelect}
        className="hidden"
        data-testid="input-file-upload"
      />

      {previewUrl ? (
        <div className="relative rounded-md overflow-hidden border">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-64 object-cover"
            data-testid="img-preview"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2"
            onClick={handleRemove}
            data-testid="button-remove-image"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          className="w-full h-64 border-dashed flex flex-col items-center justify-center gap-2"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          data-testid="button-upload-trigger"
        >
          {isUploading ? (
            <>
              <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-muted-foreground">
                Uploading...
              </span>
            </>
          ) : (
            <>
              <ImageIcon className="h-8 w-8 text-muted-foreground" />
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm font-medium">Click to upload</span>
                <span className="text-xs text-muted-foreground">
                  {acceptedTypes.map((t) => t.split("/")[1]).join(", ")} (max{" "}
                  {maxSizeMB}MB)
                </span>
              </div>
            </>
          )}
        </Button>
      )}
    </div>
  );
}
