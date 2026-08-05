import React from 'react';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen text-gray-100">
      {/* 3D Particles Background */}
      <ParticlesBackground />

      {/* Floating Navigation Header & Page Progress */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10 pt-4">
        <Hero />
        
        {/* Horizontal Divider Gradients */}
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <About />
        
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <Skills />
        
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <Experience />
        
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <Education />
        
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <Achievements />
        
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <Gallery />
        
        <div className="w-full max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        <Contact />
      </main>
    </div>
  );
}

export default App;
