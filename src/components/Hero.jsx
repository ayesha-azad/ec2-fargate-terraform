import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-4xl text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              DevOps Engineer
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Building scalable infrastructure & automating cloud-native
            deployments
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold transition-all transform hover:scale-105">
              View Projects
            </button>
            <button className="px-8 py-3 border border-gray-500 hover:border-blue-400 rounded-full font-semibold transition-all transform hover:scale-105">
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
