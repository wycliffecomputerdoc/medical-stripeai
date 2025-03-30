
import React from "react";
import { CheckCircle, Brain, LineChart, Shield } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Brain className="w-10 h-10 text-zebra-500" />,
      title: "AI-Powered Analysis",
      description:
        "Leverage cutting-edge artificial intelligence to analyze medical images with exceptional accuracy and speed.",
    },
    {
      icon: <CheckCircle className="w-10 h-10 text-zebra-500" />,
      title: "Early Disease Detection",
      description:
        "Identify potential health issues earlier, enabling faster intervention and improved patient outcomes.",
    },
    {
      icon: <LineChart className="w-10 h-10 text-zebra-500" />,
      title: "Comprehensive Reporting",
      description:
        "Receive detailed reports with actionable insights that help guide clinical decision-making.",
    },
    {
      icon: <Shield className="w-10 h-10 text-zebra-500" />,
      title: "Secure & Compliant",
      description:
        "Your medical data is protected with enterprise-grade security and full regulatory compliance.",
    },
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Medical Imaging <span className="text-zebra-500">Excellence</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Our AI-powered platform is transforming how healthcare providers analyze 
            and interpret medical images, leading to faster and more accurate diagnoses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-zebra-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
