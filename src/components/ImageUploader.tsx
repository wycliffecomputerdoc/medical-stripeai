
import React, { useState } from "react";
import { Upload, Image, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

interface ImageUploaderProps {
  onImageSelect?: (imageUrl: string) => void;
  maxSize?: number; // in MB
  accept?: string;
  title?: string;
  description?: string;
}

const ImageUploader = ({
  onImageSelect,
  maxSize = 5, // Default max size: 5MB
  accept = "image/*",
  title = "Upload Image",
  description = "Drag and drop your image here or click to browse",
}: ImageUploaderProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith("image/")) {
      toast({
        variant: "destructive",
        title: "Invalid file type",
        description: "Please upload an image file.",
      });
      return;
    }

    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: `Image should be less than ${maxSize}MB.`,
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const imageUrl = reader.result as string;
      setSelectedImage(imageUrl);
      setFileName(file.name);
      if (onImageSelect) {
        onImageSelect(imageUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setSelectedImage(null);
    setFileName("");
    if (onImageSelect) {
      onImageSelect("");
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>

      {!selectedImage ? (
        <div className="p-8">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <div className="mx-auto flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zebra-50 text-zebra-500 mb-4">
                <Upload className="h-6 w-6" />
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-800">
                  Drag and drop your image here or
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Supports JPG, PNG, GIF up to {maxSize}MB
                </p>
              </div>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                accept={accept}
                onChange={handleImageUpload}
              />
              <Button
                className="bg-zebra-500 hover:bg-zebra-600"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                Select image
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8">
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <img
              src={selectedImage}
              alt="Uploaded"
              className="w-full h-auto object-contain"
            />
            <button
              onClick={clearImage}
              className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm border border-gray-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-500 truncate">{fileName}</p>
        </div>
      )}
    </Card>
  );
};

export default ImageUploader;
