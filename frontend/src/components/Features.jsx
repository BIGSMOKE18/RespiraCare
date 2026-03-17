import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  Activity, 
  Upload, 
  ScanLine, 
  Stethoscope, 
  BookOpen, 
  Mic,
  ArrowRight 
} from 'lucide-react';
import { mockDiagnosticResult, mockXrayAnalysis, mockCTScanAnalysis, mockEducationalResources, mockVoiceAnalysis } from '../data/mock';
import { toast } from 'sonner';

const Features = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const features = [
    {
      id: 1,
      title: "Know Your Lungs",
      description: "Check your lung health with AI-powered insights.",
      icon: Activity,
      color: "from-[#0A2463] to-[#1E3A8A]",
      action: () => {
        toast.success("Lung Health Analysis", {
          description: `Confidence: ${mockDiagnosticResult.confidence}% - ${mockDiagnosticResult.severity} severity detected`
        });
      }
    },
    {
      id: 2,
      title: "Upload X-ray",
      description: "Analyze your chest X-ray instantly.",
      icon: Upload,
      color: "from-[#1E3A8A] to-[#0A2463]",
      action: () => {
        toast.success("X-ray Analysis Complete", {
          description: mockXrayAnalysis.findings
        });
      }
    },
    {
      id: 3,
      title: "Upload CT Scan",
      description: "Detect disease severity from your CT scan.",
      icon: ScanLine,
      color: "from-[#0A2463] to-[#1E3A8A]",
      action: () => {
        toast.success("CT Scan Analysis Complete", {
          description: `${mockCTScanAnalysis.findings} - Confidence: ${mockCTScanAnalysis.confidence}%`
        });
      }
    },
    {
      id: 4,
      title: "Consult Doctor",
      description: "Get expert consultation from top doctors.",
      icon: Stethoscope,
      color: "from-[#1E3A8A] to-[#0A2463]",
      action: () => {
        toast.success("Connecting to Doctor", {
          description: "Finding available specialists in your area..."
        });
      }
    },
    {
      id: 5,
      title: "Educational Resources",
      description: "Learn more about lung health and care.",
      icon: BookOpen,
      color: "from-[#0A2463] to-[#1E3A8A]",
      action: () => {
        toast.success("Resources Available", {
          description: `${mockEducationalResources.length} educational materials ready`
        });
      }
    },
    {
      id: 6,
      title: "Upload Voice",
      description: "Analyze breathing sounds for potential issues.",
      icon: Mic,
      color: "from-[#1E3A8A] to-[#0A2463]",
      action: () => {
        toast.success("Voice Analysis Complete", {
          description: mockVoiceAnalysis.breathingPattern
        });
      }
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#0A2463]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-[#0A2463]/10 mb-4">
            <span className="text-[#0A2463] font-semibold text-sm">OUR SERVICES</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2463] mb-4">
            Comprehensive Diagnostic Solutions
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Advanced AI-powered tools for accurate COPD and Pneumonia detection
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.id}
                className="group relative p-8 bg-white hover:bg-gradient-to-br hover:from-white hover:to-gray-50 border-2 border-gray-100 hover:border-[#D4AF37] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`
                }}
                onClick={() => {
                  setSelectedFeature(feature.id);
                  feature.action();
                }}
              >
                {/* Icon Container */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-[#D4AF37]" strokeWidth={2} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#0A2463] mb-3 group-hover:text-[#1E3A8A] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Action Button */}
                <Button
                  variant="ghost"
                  className="text-[#0A2463] hover:text-[#D4AF37] font-semibold p-0 h-auto group-hover:translate-x-2 transition-transform duration-300"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Card>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Features;
