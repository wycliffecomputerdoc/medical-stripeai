
import React, { useState } from "react";
import { Upload, Image, X, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";

const ANALYSIS_TYPES = [
  { id: "xray", name: "X-Ray Analysis", description: "For chest and bone X-rays" },
  { id: "ct", name: "CT Scan Analysis", description: "For CT scan images" },
  { id: "mri", name: "MRI Analysis", description: "For MRI scan images" },
  { id: "skin", name: "Skin Analysis", description: "For dermatological conditions" },
  { id: "ultrasound", name: "Ultrasound Analysis", description: "For ultrasound images" }
];

const MOCK_RESULTS = {
  xray: {
    condition: "Potential pulmonary nodule",
    confidence: 89,
    details: "Small nodular opacity detected in the right upper lobe.",
    recommendations: [
      "Follow-up CT scan recommended in 3-6 months",
      "Consult with pulmonologist to discuss findings",
      "No immediate action required if asymptomatic"
    ]
  },
  ct: {
    condition: "Mild hepatic steatosis",
    confidence: 92,
    details: "Increased liver attenuation suggesting fatty liver disease.",
    recommendations: [
      "Dietary and lifestyle modifications recommended",
      "Consider blood tests to evaluate liver function",
      "Follow-up scan in 6-12 months to monitor progression"
    ]
  },
  mri: {
    condition: "Early degenerative changes",
    confidence: 87,
    details: "Mild degenerative disc disease detected in L4-L5 region.",
    recommendations: [
      "Physical therapy may help manage symptoms",
      "Consider pain management options if symptomatic",
      "Follow ergonomic guidelines for daily activities"
    ]
  },
  skin: {
    condition: "Suspected melanocytic nevus",
    confidence: 86,
    details: "Irregular but benign-appearing pigmented lesion.",
    recommendations: [
      "Regular monitoring for changes in size, shape, or color",
      "Consider dermatological evaluation for definitive diagnosis",
      "Apply sun protection to prevent further damage"
    ]
  },
  ultrasound: {
    condition: "Thyroid nodule",
    confidence: 83,
    details: "Hypoechoic nodule measuring approximately 0.8cm detected in right thyroid lobe.",
    recommendations: [
      "Follow-up ultrasound in 6-12 months to monitor for changes",
      "Consider fine needle aspiration if nodule grows or changes appearance",
      "No immediate intervention required based on imaging characteristics"
    ]
  }
};

const AIAnalysis = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [results, setResults] = useState<any | null>(null);
  const [analysisType, setAnalysisType] = useState<string>("xray");
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast({
          variant: "destructive",
          title: "Invalid file type",
          description: "Please upload an image file.",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
        setFileName(file.name);
        setResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setFileName("");
    setResults(null);
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    
    // Simulate AI analysis with a timeout
    setTimeout(() => {
      // Use mock results based on the selected analysis type
      setResults(MOCK_RESULTS[analysisType as keyof typeof MOCK_RESULTS]);
      setAnalyzing(false);
      
      toast({
        title: "Analysis Complete",
        description: "AI has finished analyzing your medical image.",
      });
    }, 2000);
  };

  const handleAnalysisTypeChange = (value: string) => {
    setAnalysisType(value);
    setResults(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold">AI Medical Image Analysis</h3>
          <p className="text-gray-600 mt-1">
            Upload a medical image for AI-powered disease detection
          </p>
        </div>

        {!selectedImage ? (
          <div className="p-8">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Analysis Type
              </label>
              <Select value={analysisType} onValueChange={handleAnalysisTypeChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select analysis type" />
                </SelectTrigger>
                <SelectContent>
                  {ANALYSIS_TYPES.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      <div>
                        <div className="font-medium">{type.name}</div>
                        <div className="text-xs text-gray-500">{type.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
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
                    {ANALYSIS_TYPES.find(t => t.id === analysisType)?.description || "Supports various medical images"}
                  </p>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept="image/*"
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

            <div className="mt-6">
              <div className="rounded-lg bg-amber-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-amber-800">
                      Health Disclaimer
                    </h3>
                    <div className="mt-2 text-sm text-amber-700">
                      <p>
                        This AI analysis is not a substitute for professional medical advice, 
                        diagnosis, or treatment. Always consult with qualified healthcare 
                        providers regarding any medical conditions or concerns.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="mb-4">
                  <Select value={analysisType} onValueChange={handleAnalysisTypeChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select analysis type" />
                    </SelectTrigger>
                    <SelectContent>
                      {ANALYSIS_TYPES.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          <div>
                            <div className="font-medium">{type.name}</div>
                            <div className="text-xs text-gray-500">{type.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="relative rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={selectedImage}
                    alt="Uploaded medical image"
                    className="w-full h-auto object-contain"
                  />
                  <button
                    onClick={clearImage}
                    className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm border border-gray-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-500 truncate">
                  {fileName}
                </p>
                <div className="mt-4">
                  <Button
                    className="w-full bg-zebra-500 hover:bg-zebra-600"
                    onClick={analyzeImage}
                    disabled={analyzing}
                  >
                    {analyzing ? "Analyzing..." : "Analyze Image"}
                  </Button>
                </div>
              </div>

              <div>
                {analyzing ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-zebra-200 border-t-zebra-500"></div>
                      <p className="mt-4 text-gray-600">
                        Analyzing image with AI...
                      </p>
                    </div>
                  </div>
                ) : results ? (
                  <Card>
                    <CardContent className="pt-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-semibold text-zebra-500">
                            Analysis Results
                          </h4>
                          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            AI Analysis Complete
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">
                          {ANALYSIS_TYPES.find(t => t.id === analysisType)?.name || "Medical image analysis"}
                        </p>
                        
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-medium text-gray-500">Detected Condition</p>
                            <p className="text-lg font-semibold">{results.condition}</p>
                          </div>
                          
                          <div>
                            <p className="text-sm font-medium text-gray-500">Confidence</p>
                            <div className="flex items-center">
                              <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                                <div 
                                  className="bg-zebra-500 h-2.5 rounded-full" 
                                  style={{ width: `${results.confidence}%` }}
                                ></div>
                              </div>
                              <span className="ml-2 text-sm font-medium">{results.confidence}%</span>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm font-medium text-gray-500">Details</p>
                            <p className="text-base">{results.details}</p>
                          </div>
                          
                          <div>
                            <p className="text-sm font-medium text-gray-500">Recommendations</p>
                            <ul className="list-disc pl-5 space-y-1">
                              {results.recommendations.map((item: string, index: number) => (
                                <li key={index} className="text-base">{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="rounded-lg bg-amber-50 p-4 text-sm">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <AlertCircle className="h-5 w-5 text-amber-400" />
                            </div>
                            <div className="ml-3">
                              <p className="text-amber-800">
                                Please consult with a healthcare professional to discuss these findings.
                                This AI analysis is not a substitute for professional medical advice.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="flex items-center justify-center h-full border border-gray-200 border-dashed rounded-lg">
                    <div className="text-center p-6">
                      <Image className="h-8 w-8 mx-auto text-gray-400" />
                      <p className="mt-2 text-sm text-gray-500">
                        Your analysis results will appear here
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysis;
