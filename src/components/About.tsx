
import React from 'react';
import { Github, Linkedin, Twitter, Facebook, CheckCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const About = () => {
  const professionalAttributes = [
    "Reliability and Accountability",
    "Attention to Detail",
    "Effective Communication",
    "Adaptability",
    "Continuous Learning",
    "Ethical Conduct"
  ];

  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <ScrollReveal className="lg:w-1/2 flex justify-center" direction="left">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
              <img 
                src="/Isava-uploads/27994c70-9c9f-496b-90fc-805e2d16bb89.png" 
                alt="Meshack Isava"
                className="relative w-96 h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal className="lg:w-1/2" direction="right">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Me</span>
            </h1>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Hello! I'm Meshack Isava.</h3>
            <p className="text-gray-600 leading-relaxed mb-4 text-lg">
              A highly motivated Software Engineer and Computer Programmer with a solid foundation in 
              software development, database management, and emerging technologies. I leverage my expertise 
              in full-stack development, system architecture, and data-driven solutions to design scalable, 
              secure, and user-friendly systems.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              With a strong commitment to data analytics, machine learning, and cloud-based technologies, 
              I aim to empower organizations to make informed, strategic decisions. I am passionate about 
              mentoring and fostering collaboration where ideas thrive.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
              {professionalAttributes.map((attr, index) => (
                <div key={index} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="text-cyan-500 flex-shrink-0" size={16} />
                  <span className="text-sm">{attr}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <a href="https://github.com/Carson-jpg" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-gray-800 text-white rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200 transform hover:scale-110">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/Carson%20De%20Galyan" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200 transform hover:scale-110">
                <Linkedin size={20} />
              </a>
              <a href="https://www.twitter.com/Carson%20De%20Galyan" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-blue-400 text-white rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200 transform hover:scale-110">
                <Twitter size={20} />
              </a>
              <a href="https://www.facebook.com/Carson%20De%20Galyan" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-blue-800 text-white rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200 transform hover:scale-110">
                <Facebook size={20} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
