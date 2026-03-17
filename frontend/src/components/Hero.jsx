import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Shield, Award, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/95 via-[#1E3A8A]/90 to-[#0A2463]/95 z-10"></div>
        <img 
          src="https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Medical Technology"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-white text-sm font-medium">AI-Powered Medical Diagnostics</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to
            <span className="block bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] bg-clip-text text-transparent mt-2">
              PulmoCare
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Your AI-Powered Health Diagnostic Platform for COPD & Pneumonia
            <span className="block mt-2 text-lg text-gray-300">
              Advanced medical imaging analysis with clinical precision
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D4AF37] text-[#0A2463] font-semibold px-8 py-6 text-lg rounded-xl shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 hover:scale-105"
            >
              Start Diagnosis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#0A2463] font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
            >
              Learn More
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <Shield className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
              <h3 className="text-white font-semibold text-lg mb-1">HIPAA Compliant</h3>
              <p className="text-gray-300 text-sm">Secure & Private</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <Award className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
              <h3 className="text-white font-semibold text-lg mb-1">95% Accuracy</h3>
              <p className="text-gray-300 text-sm">Clinical Grade AI</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <Clock className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
              <h3 className="text-white font-semibold text-lg mb-1">Instant Results</h3>
              <p className="text-gray-300 text-sm">AI-Powered Speed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
