
import React from "react";
import { NavLink } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-zebra-50 to-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0 md:pr-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Advanced Medical Imaging
              <span className="text-zebra-500 block mt-2">Powered by AI</span>
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-lg">
              Transforming healthcare with AI-powered medical imaging solutions that detect diseases early, 
              analyze skin conditions, and improve patient outcomes across 32,000+ screenings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <NavLink to="/analysis" className="btn-primary text-center">
                Try AI Analysis
              </NavLink>
              <NavLink to="/services" className="btn-secondary text-center">
                Explore Services
              </NavLink>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-zebra-200 rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-zebra-300 rounded-full opacity-30"></div>
              <div className="relative z-10 bg-white p-4 rounded-xl shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1581595219565-956f0453f795?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
                  alt="Medical imaging technology"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;
