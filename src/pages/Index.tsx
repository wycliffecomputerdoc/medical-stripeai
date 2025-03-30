
import React from "react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { ArrowRight, FileText, CheckCircle, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

const Index = () => {
  const testimonials = [
    {
      quote:
        "MediCure's AI analysis has transformed our diagnostic workflow, significantly reducing the time to identify potential issues.",
      author: "Dr. Sarah Johnson",
      role: "Radiologist at Metro Hospital",
    },
    {
      quote:
        "As a healthcare provider, I've seen firsthand how this technology improves accuracy in detecting early signs of disease.",
      author: "Dr. Michael Chen",
      role: "Chief of Radiology, City Medical Center",
    },
    {
      quote:
        "The platform's ease of use and rapid results have made it an essential tool in our clinical practice.",
      author: "Dr. Rebecca Martinez",
      role: "Neurologist, University Hospital",
    },
  ];

  const caseStudies = [
    {
      icon: <FileText className="h-8 w-8 text-zebra-500" />,
      title: "Early Detection Success",
      description:
        "How AI analysis identified early-stage lung nodules that were missed in traditional screenings.",
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-zebra-500" />,
      title: "Improved Accuracy",
      description:
        "93% increase in diagnostic accuracy after implementing our AI imaging solutions.",
    },
    {
      icon: <Users className="h-8 w-8 text-zebra-500" />,
      title: "Patient Outcomes",
      description:
        "Reducing time-to-treatment by 40% with faster, more accurate diagnostics.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero />

      <section id="features" className="section bg-gray-50">
        <Features />
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It <span className="text-zebra-500">Works</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our advanced AI platform analyzes medical images to detect potential health issues 
              with remarkable accuracy and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Upload",
                description: "Upload your medical image securely to our platform.",
              },
              {
                step: "02",
                title: "Analyze",
                description: "Our AI algorithms analyze the image for potential abnormalities.",
              },
              {
                step: "03",
                title: "Results",
                description: "Receive detailed analysis with actionable recommendations.",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -top-6 -left-6 text-7xl font-bold text-zebra-100">
                  {item.step}
                </div>
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative z-10">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-zebra-300" />
                  </div>
                )}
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
                Transforming Medical Imaging with AI
              </h2>
              <p className="text-lg mb-8 text-zebra-50">
                Our platform uses advanced AI algorithms to analyze medical images, helping 
                healthcare providers detect diseases earlier and with greater accuracy.
              </p>
              <div className="space-y-4">
                {[
                  "Faster diagnosis and treatment planning",
                  "Reduced healthcare costs through early detection",
                  "Improved clinical outcomes for patients",
                  "Continuous learning and improvement through AI",
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-zebra-200" />
                    </div>
                    <p className="ml-3">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <NavLink to="/analysis" className="btn-secondary">
                  Try AI Analysis
                </NavLink>
              </div>
            </div>
            <div className="relative">
              <div className="bg-zebra-600 rounded-xl p-6 md:p-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { value: "98%", label: "Accuracy Rate" },
                    { value: "3x", label: "Faster Analysis" },
                    { value: "60%", label: "Earlier Detection" },
                    { value: "40%", label: "Cost Reduction" },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="bg-white/10 backdrop-filter backdrop-blur-lg p-4 md:p-6 rounded-lg"
                    >
                      <div className="text-3xl md:text-4xl font-bold mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-zebra-100">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-zebra-400 rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-zebra-400 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Case <span className="text-zebra-500">Studies</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              See how our AI-powered medical imaging technology is making a difference 
              in real healthcare settings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{study.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{study.title}</h3>
                <p className="text-gray-600 mb-4">{study.description}</p>
                <a
                  href="#"
                  className="inline-flex items-center text-zebra-500 hover:text-zebra-600 font-medium"
                >
                  Read more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What <span className="text-zebra-500">Experts Say</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Healthcare professionals trust our AI-powered imaging solutions 
              to enhance their diagnostic capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50 border-gray-100">
                <CardContent className="p-6">
                  <div className="mb-4 text-xl text-gray-600">
                    <span className="text-5xl text-zebra-200 leading-none font-serif">
                      &ldquo;
                    </span>
                    {testimonial.quote}
                    <span className="text-5xl text-zebra-200 leading-none font-serif">
                      &rdquo;
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-zebra-500 to-zebra-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Medical Imaging?
          </h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto text-zebra-50">
            Join leading healthcare providers using our AI-powered platform 
            to improve diagnostic accuracy and patient outcomes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <NavLink
              to="/analysis"
              className="px-6 py-3 bg-white text-zebra-500 font-medium rounded-md hover:bg-zebra-50 transition-colors"
            >
              Try AI Analysis
            </NavLink>
            <NavLink to="/services" className="btn-secondary">
              Explore Services
            </NavLink>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
