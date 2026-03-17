import React from 'react';
import { Activity, User } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0A2463] to-[#1E3A8A] flex items-center justify-center shadow-lg">
              <Activity className="w-6 h-6 text-[#D4AF37]" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#0A2463] tracking-tight">
                PulmoCare
              </h1>
              <p className="text-xs text-gray-500 -mt-1">AI Diagnostics</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-700 hover:text-[#0A2463] font-medium transition-colors duration-200">
              Services
            </a>
            <a href="#how-it-works" className="text-gray-700 hover:text-[#0A2463] font-medium transition-colors duration-200">
              How It Works
            </a>
            <a href="#resources" className="text-gray-700 hover:text-[#0A2463] font-medium transition-colors duration-200">
              Resources
            </a>
          </nav>

          {/* User Profile */}
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full border-2 border-[#0A2463] hover:bg-[#0A2463] hover:text-white transition-all duration-300"
          >
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
