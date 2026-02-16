
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Resume from '../components/Resume';
import Services from '../components/Services';
import Projects from '../components/Projects';
import LabChallenges from '../components/LabChallenges';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <Hero />
      <About />
      <Resume />
      <Services />
      <Projects />
      <LabChallenges />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
