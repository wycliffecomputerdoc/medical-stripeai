
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { CheckCircle } from "lucide-react";

const About = () => {
  const teamMembers = [
    {
      name: "Dr. Jane Smith",
      role: "Chief Medical Officer",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "David Johnson",
      role: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Dr. Sarah Chen",
      role: "Head of AI Research",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Michael Rodriguez",
      role: "VP of Product",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
    },
  ];

  const partners = [
    { name: "Metro Hospital", logo: "https://via.placeholder.com/150x60?text=Metro+Hospital" },
    { name: "HealthTech Inc", logo: "https://via.placeholder.com/150x60?text=HealthTech" },
    { name: "Medical Research Group", logo: "https://via.placeholder.com/150x60?text=MRG" },
    { name: "Global Health Initiative", logo: "https://via.placeholder.com/150x60?text=GHI" },
    { name: "University Hospital", logo: "https://via.placeholder.com/150x60?text=University" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <section className="bg-gradient-to-br from-zebra-500 to-zebra-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About MediCure</h1>
            <p className="text-xl text-zebra-50">
              We're transforming healthcare with AI-powered medical imaging solutions
              that help detect diseases earlier and improve patient outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Our <span className="text-zebra-500">Mission</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                At MediCure, we're on a mission to revolutionize medical imaging through 
                artificial intelligence, empowering healthcare providers with tools 
                that improve detection accuracy, speed diagnosis, and ultimately save lives.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Founded by a team of medical professionals and AI researchers, we combine 
                cutting-edge technology with deep clinical expertise to create solutions 
                that address real healthcare challenges.
              </p>
              <div className="space-y-3">
                {[
                  "Early detection of diseases through AI-powered image analysis",
                  "Supporting clinicians with fast, accurate diagnostic tools",
                  "Improving healthcare outcomes while reducing costs",
                  "Making advanced medical imaging accessible worldwide",
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-zebra-500" />
                    </div>
                    <p className="ml-3 text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-zebra-200 rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-zebra-300 rounded-full opacity-30"></div>
              <div className="relative z-10 rounded-xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Medical imaging professionals"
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
              Our <span className="text-zebra-500">Team</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Meet the experts behind MediCure's innovative AI medical imaging platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm overflow-hidden transition-transform hover:-translate-y-1"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-zebra-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-zebra-500">Story</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-12">
            {[
              {
                year: "2018",
                title: "The Beginning",
                description:
                  "MediCure was founded by a team of radiologists and AI researchers who recognized the potential for machine learning to transform medical imaging diagnostics.",
              },
              {
                year: "2019",
                title: "First Algorithm",
                description:
                  "We developed our first AI algorithm capable of detecting lung nodules from chest X-rays with accuracy comparable to experienced radiologists.",
              },
              {
                year: "2020",
                title: "Platform Launch",
                description:
                  "Launched our comprehensive medical imaging platform, enabling healthcare providers to leverage AI for multiple diagnostic use cases.",
              },
              {
                year: "2021",
                title: "Global Expansion",
                description:
                  "Expanded our services to healthcare providers across North America, Europe, and Asia, improving care for millions of patients.",
              },
              {
                year: "Today",
                title: "Leading Innovation",
                description:
                  "Now a leader in AI medical imaging, we continue to develop cutting-edge solutions that help healthcare providers deliver better patient care.",
              },
            ].map((item, index) => (
              <div key={index} className="flex">
                <div className="flex-shrink-0 mr-6">
                  <div className="w-16 h-16 bg-zebra-500 text-white rounded-full flex items-center justify-center font-bold">
                    {item.year}
                  </div>
                  {index < 4 && (
                    <div className="w-0.5 h-20 bg-zebra-200 mx-auto mt-2"></div>
                  )}
                </div>
                <div className="pt-3">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-zebra-500">Partners</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We collaborate with leading healthcare organizations to advance 
              medical imaging technology and improve patient care.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-24"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-zebra-500 to-zebra-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto text-zebra-50">
            Together, we can transform healthcare through advanced AI-powered medical imaging.
          </p>
          <a
            href="#contact"
            className="px-6 py-3 bg-white text-zebra-500 font-medium rounded-md hover:bg-zebra-50 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
