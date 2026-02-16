
import React from 'react';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="bg-gray-900 relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20"></div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[600px]">
          <motion.div
            className="lg:w-1/2 mb-12 lg:mb-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <img 
                src="/Isava-uploads/30b1427b-d4e1-43c8-9eae-598fe2f73425.png" 
                alt="Meshack Isava"
                className="relative w-80 h-80 object-cover rounded-full border-4 border-cyan-400 shadow-2xl"
              />
            </div>
          </motion.div>
          <motion.div
            className="lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h6 className="text-cyan-400 text-xl mb-4 font-semibold">Meshack Isava</h6>
            <h1 className="text-white text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Software<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
                Engineer
              </span>
              <br />& Mentor
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl">
              A highly motivated, detail-oriented Software Engineer based in Nairobi/Kitale, Kenya. 
              I leverage full-stack development, system architecture, and data-driven solutions to design 
              scalable, secure, and user-friendly systems. Passionate about mentoring upcoming developers 
              and driving digital transformation.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a 
                href="#"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-500 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                <Download size={20} />
                DOWNLOAD CV
              </a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border-2 border-cyan-400 text-cyan-400 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200"
              >
                GET IN TOUCH
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
