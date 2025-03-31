
import React from "react";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

const Register = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <RegistrationForm />
      </div>
      <Footer />
    </div>
  );
};

export default Register;
