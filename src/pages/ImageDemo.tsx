
import React, { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { ArrowRight, Image } from "lucide-react";

const ImageDemo = () => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleImageSelect = (imageUrl: string) => {
    if (imageUrl && !uploadedImages.includes(imageUrl)) {
      setUploadedImages([...uploadedImages, imageUrl]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Image <span className="text-zebra-500">Gallery</span>
            </h1>
            <p className="text-lg text-gray-700">
              Upload and manage your images with our easy-to-use interface
            </p>
          </div>

          <div className="mb-12">
            <ImageUploader 
              onImageSelect={handleImageSelect} 
              title="Add to Gallery"
              description="Upload an image to add to your collection"
            />
          </div>

          {uploadedImages.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Your Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {uploadedImages.map((image, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="aspect-square relative">
                        <img 
                          src={image} 
                          alt={`Uploaded image ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-sm text-gray-500">Image {index + 1}</p>
                        <a 
                          href={image} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-zebra-500 hover:text-zebra-600 font-medium text-sm mt-2"
                        >
                          View full size
                          <ArrowRight className="ml-2 h-3 w-3" />
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {uploadedImages.length === 0 && (
            <div className="flex items-center justify-center h-64 border border-gray-200 border-dashed rounded-lg">
              <div className="text-center p-6">
                <Image className="h-8 w-8 mx-auto text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">
                  Upload images to see them in your gallery
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ImageDemo;
