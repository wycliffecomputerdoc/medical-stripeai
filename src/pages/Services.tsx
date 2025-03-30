
import React from "react";
import { NavLink } from "react-router-dom";
import Footer from "@/components/Footer";
import { CheckCircle, Zap, Shield, FileText, Brain, LineChart } from "lucide-react";

const Services = () => {
  const serviceCategories = [
    {
      title: "AI Diagnostic Imaging",
      icon: <Brain className="h-16 w-16 text-zebra-500" />,
      description:
        "Our advanced AI algorithms analyze medical images to detect abnormalities and support diagnostic decisions.",
      features: [
        "X-ray analysis for pulmonary conditions",
        "MRI brain scan interpretation",
        "CT scan analysis for multiple organs",
        "Mammography screening support",
      ],
    },
    {
      title: "Clinical Decision Support",
      icon: <FileText className="h-16 w-16 text-zebra-500" />,
      description:
        "Comprehensive reporting and decision support tools to help healthcare providers make informed treatment choices.",
      features: [
        "Automated preliminary findings reports",
        "Disease progression monitoring",
        "Treatment response assessment",
        "Risk stratification analytics",
      ],
    },
    {
      title: "Integration Solutions",
      icon: <Zap className="h-16 w-16 text-zebra-500" />,
      description:
        "Seamless integration with existing healthcare IT systems and workflows to enhance productivity.",
      features: [
        "PACS/RIS system integration",
        "EMR/EHR connectivity",
        "Cloud-based deployment options",
        "API access for custom implementations",
      ],
    },
    {
      title: "Data Security & Compliance",
      icon: <Shield className="h-16 w-16 text-zebra-500" />,
      description:
        "Enterprise-grade security and compliance measures to protect sensitive patient data.",
      features: [
        "HIPAA and GDPR compliant systems",
        "End-to-end encryption",
        "Role-based access controls",
        "Comprehensive audit trails",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <section className="bg-gradient-to-br from-zebra-500 to-zebra-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-zebra-50">
              Comprehensive AI-powered solutions for medical imaging and diagnostic support
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-6">
                AI-Powered <span className="text-zebra-500">Medical Imaging</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Our advanced AI platform analyzes medical images with exceptional accuracy, 
                helping healthcare providers detect diseases earlier and improve patient outcomes.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Whether you're a small clinic or a large hospital network, our solutions 
                can be tailored to meet your specific needs and integrate seamlessly with 
                your existing workflows.
              </p>
              <div className="space-y-3">
                {[
                  "Faster diagnostic support for clinicians",
                  "Higher accuracy and fewer false positives",
                  "Seamless integration with existing systems",
                  "Continuous improvement through machine learning",
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-zebra-500" />
                    </div>
                    <p className="ml-3 text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <NavLink to="/analysis" className="btn-primary">
                  Try AI Analysis
                </NavLink>
              </div>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-zebra-200 rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-zebra-300 rounded-full opacity-30"></div>
              <div className="relative z-10 rounded-xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="AI medical imaging"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-zebra-500">Services</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Comprehensive solutions to enhance medical imaging capabilities and 
              improve diagnostic accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceCategories.map((category, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-6">{category.icon}</div>
                <h3 className="text-2xl font-semibold mb-4">{category.title}</h3>
                <p className="text-gray-700 mb-6">{category.description}</p>
                <ul className="space-y-3">
                  {category.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <CheckCircle className="h-5 w-5 text-zebra-500" />
                      </div>
                      <p className="ml-3 text-gray-700">{feature}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Supported <span className="text-zebra-500">Image Types</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our AI platform supports analysis of a wide range of medical imaging modalities.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "X-Ray", icon: "https://via.placeholder.com/80?text=X-Ray" },
              { name: "MRI", icon: "https://via.placeholder.com/80?text=MRI" },
              { name: "CT Scan", icon: "https://via.placeholder.com/80?text=CT" },
              { name: "Ultrasound", icon: "https://via.placeholder.com/80?text=US" },
              { name: "Mammography", icon: "https://via.placeholder.com/80?text=Mammo" },
              { name: "PET Scan", icon: "https://via.placeholder.com/80?text=PET" },
            ].map((type, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg text-center hover:bg-zebra-50 transition-colors"
              >
                <img
                  src={type.icon}
                  alt={type.name}
                  className="w-20 h-20 mx-auto mb-4"
                />
                <h3 className="text-lg font-medium">{type.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-zebra-500 text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Technology Advantage
              </h2>
              <p className="text-lg mb-6 text-zebra-50">
                Our proprietary AI algorithms have been trained on millions of medical images 
                and validated through rigorous clinical testing to ensure exceptional accuracy 
                and reliability.
              </p>
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="flex items-center mb-2">
                    <LineChart className="h-6 w-6 mr-3" />
                    <h3 className="text-xl font-semibold">Deep Learning Architecture</h3>
                  </div>
                  <p className="text-zebra-50">
                    Our neural networks are specifically designed for medical imaging analysis, 
                    with specialized architectures for different modalities and use cases.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Brain className="h-6 w-6 mr-3" />
                    <h3 className="text-xl font-semibold">Continuous Learning</h3>
                  </div>
                  <p className="text-zebra-50">
                    Our systems continuously improve through feedback loops and new data, 
                    ensuring they stay at the cutting edge of medical imaging analysis.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-zebra-400 rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-zebra-400 rounded-full opacity-30"></div>
              <div className="relative z-10 bg-zebra-600 rounded-xl p-8">
                <img
                  src="https://via.placeholder.com/600x400?text=AI+Technology+Visualization"
                  alt="AI technology visualization"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Implementation <span className="text-zebra-500">Process</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We make it easy to integrate our AI medical imaging solutions into your workflow.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-zebra-200"></div>
              <div className="space-y-12">
                {[
                  {
                    step: "1",
                    title: "Initial Consultation",
                    description:
                      "We meet with your team to understand your specific needs and challenges.",
                  },
                  {
                    step: "2",
                    title: "Custom Solution Design",
                    description:
                      "Our experts design a tailored implementation plan for your organization.",
                  },
                  {
                    step: "3",
                    title: "Integration & Setup",
                    description:
                      "We integrate our platform with your existing systems and provide training.",
                  },
                  {
                    step: "4",
                    title: "Go-Live & Support",
                    description:
                      "Your solution goes live with ongoing support from our technical team.",
                  },
                ].map((item, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-zebra-500 text-white rounded-full flex items-center justify-center font-bold z-10 relative">
                          {item.step}
                        </div>
                      </div>
                      <div className="bg-white ml-6 p-6 rounded-lg shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-700">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-zebra-500 to-zebra-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Medical Imaging Capabilities?
          </h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto text-zebra-50">
            Experience the power of AI-driven medical image analysis today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <NavLink
              to="/analysis"
              className="px-6 py-3 bg-white text-zebra-500 font-medium rounded-md hover:bg-zebra-50 transition-colors"
            >
              Try AI Analysis
            </NavLink>
            <a
              href="#contact"
              className="px-6 py-3 bg-transparent text-white font-medium rounded-md border border-white hover:bg-white/10 transition-colors"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
