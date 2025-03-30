
import React from "react";
import AIAnalysis from "@/components/AIAnalysis";
import Footer from "@/components/Footer";
import { BarChart, Users, Activity, Stethoscope } from "lucide-react";

const Analysis = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <section className="bg-gradient-to-br from-zebra-500 to-zebra-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">AI Medical Image Analysis</h1>
            <p className="text-xl text-zebra-50">
              Upload your medical images for AI-powered disease detection and analysis
            </p>
          </div>
        </div>
      </section>

      {/* New Statistics Section */}
      <section className="section bg-white border-b border-gray-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-zebra-500">Screening</span> Statistics
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Real-time data on medical screenings performed through our platform and partner hospitals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Users className="h-10 w-10 text-zebra-500" />,
                value: "32,457",
                label: "Total Patients Screened",
                change: "+12% this month",
                positive: true
              },
              {
                icon: <BarChart className="h-10 w-10 text-zebra-500" />,
                value: "18,392",
                label: "Online Screenings",
                change: "+24% this month",
                positive: true
              },
              {
                icon: <Stethoscope className="h-10 w-10 text-zebra-500" />,
                value: "14,065",
                label: "Hospital Screenings",
                change: "+8% this month",
                positive: true
              },
              {
                icon: <Activity className="h-10 w-10 text-zebra-500" />,
                value: "94.3%",
                label: "AI Accuracy Rate",
                change: "+2.1% from baseline",
                positive: true
              }
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-zebra-50 rounded-full">{stat.icon}</div>
                  <div className={`text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Analyze Your <span className="text-zebra-500">Medical Images</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our AI platform can analyze X-rays, MRIs, CT scans, skin conditions, and more to detect potential 
              health issues with exceptional accuracy.
            </p>
          </div>

          <AIAnalysis />
          
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-semibold mb-4">How It Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    step: "Upload",
                    description: "Upload your medical image securely to our platform.",
                  },
                  {
                    step: "Analyze",
                    description: "Our AI algorithms analyze the image for potential abnormalities.",
                  },
                  {
                    step: "Results",
                    description: "Receive detailed analysis with actionable recommendations.",
                  },
                ].map((item, i) => (
                  <div key={i} className="relative p-4">
                    <div className="text-3xl font-bold text-zebra-500 mb-2">{i + 1}</div>
                    <h4 className="text-lg font-semibold mb-2">{item.step}</h4>
                    <p className="text-gray-600">{item.description}</p>
                    {i < 2 && (
                      <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-zebra-300">
                        →
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Important <span className="text-zebra-500">Information</span>
              </h2>
              <div className="space-y-6">
                <div className="border-l-4 border-zebra-500 pl-4">
                  <h3 className="text-lg font-semibold mb-2">Medical Disclaimer</h3>
                  <p className="text-gray-700">
                    This AI analysis is not a substitute for professional medical advice, diagnosis,
                    or treatment. Always consult with qualified healthcare providers regarding
                    any medical conditions or concerns.
                  </p>
                </div>
                <div className="border-l-4 border-zebra-500 pl-4">
                  <h3 className="text-lg font-semibold mb-2">Privacy & Security</h3>
                  <p className="text-gray-700">
                    Your medical images are processed with strict privacy controls and
                    enterprise-grade security. We do not store your images unless you explicitly
                    consent to this.
                  </p>
                </div>
                <div className="border-l-4 border-zebra-500 pl-4">
                  <h3 className="text-lg font-semibold mb-2">Enhanced AI Capabilities</h3>
                  <p className="text-gray-700">
                    Our upgraded AI can now detect a wider range of conditions including various internal
                    diseases from medical scans and dermatological issues from skin images.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-zebra-200 rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-zebra-300 rounded-full opacity-30"></div>
              <div className="relative z-10 bg-gray-50 rounded-xl p-6">
                <img
                  src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Medical imaging"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-zebra-500 to-zebra-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            For Healthcare Providers
          </h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto text-zebra-50">
            Looking to implement our AI medical imaging solutions across your organization?
            Contact our team for enterprise solutions and integrations.
          </p>
          <a
            href="#contact"
            className="px-6 py-3 bg-white text-zebra-500 font-medium rounded-md hover:bg-zebra-50 transition-colors"
          >
            Contact Enterprise Sales
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Analysis;
