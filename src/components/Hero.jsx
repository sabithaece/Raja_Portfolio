import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaTrophy, FaUserGraduate, FaArrowDown } from 'react-icons/fa';
import TypingEffect from './TypingEffect';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-12 overflow-hidden px-4 md:px-8 max-w-6xl mx-auto">
      {/* Radial overlay to dim background points and focus on hero */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070913]/30 via-[#070913]/60 to-[#070913] pointer-events-none -z-10" />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content - Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >


          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 font-display">
            Hi, I'm <span className="text-gradient-cyan-purple font-extrabold">RAJAPRADHAP</span>
          </h1>

          <div className="text-xl md:text-2xl font-semibold mb-6 flex flex-wrap items-center gap-2 text-gray-300">
            <span>Specialized as a</span>
            <TypingEffect />
          </div>

          <p className="text-gray-400 text-base md:text-lg mb-8 max-w-xl leading-relaxed">
            A passionate Robotics Engineer and STEM Educator specializing in mentoring students for international robotics competitions and designing creative technology curricula. Bridging the gap between theory and hands-on mechanical innovation.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="#contact"
              className="px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:opacity-95 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              download="RAJAPRADHAP_K_Resume.pdf"
              className="px-6 py-3.5 glass-panel hover:bg-white/10 text-white border border-white/10 font-semibold rounded-xl transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              Download Resume <FaArrowDown className="text-xs" />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Tech Outer Ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[300px] h-[300px] md:w-[380px] md:h-[380px] border border-dashed border-primary/20 rounded-full flex items-center justify-center"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary/40 blur-xs" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary/40 blur-xs" />
          </motion.div>

          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[280px] h-[280px] md:w-[350px] md:h-[350px] border border-dashed border-secondary/20 rounded-full"
          />

          {/* Floating Glow Backplate */}
          <div className="absolute w-[220px] h-[220px] md:w-[280px] md:h-[280px] rounded-full bg-gradient-to-tr from-primary/10 to-secondary/15 blur-[40px] -z-10 animate-pulse-glow" />

          {/* Core Floating Container */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[240px] h-[240px] md:w-[310px] md:h-[310px] rounded-2xl glass-panel p-2 overflow-hidden shadow-2xl flex items-center justify-center group"
          >
            <img
              src="/Profile.jpeg"
              alt="Rajapradhap K."
              className="w-full h-full object-cover rounded-xl transition-all duration-700 group-hover:scale-105 filter saturate-[1.1]"
            />
            {/* Overlay Grid lines for robot aesthetics */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 border border-white/5 rounded-xl pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>

      {/* Highlights Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 z-10"
      >
        {/* Highlight 1 */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-primary/30 flex items-start gap-4 transition-all hover:translate-y-[-5px] hover:shadow-lg hover:shadow-primary/5 group">
          <div className="p-3.5 bg-primary/10 rounded-xl text-primary border border-primary/20 group-hover:bg-primary/20 transition-all">
            <FaUserGraduate className="text-2xl" />
          </div>
          <div className="text-left">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">300+</h3>
            <p className="text-sm font-semibold text-gray-300 mb-1">Students Trained</p>
            <p className="text-xs text-gray-500 leading-relaxed">Inspiring kids and young engineers in building robust autonomous mechanisms.</p>
          </div>
        </div>

        {/* Highlight 2 */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-secondary/30 flex items-start gap-4 transition-all hover:translate-y-[-5px] hover:shadow-lg hover:shadow-secondary/5 group">
          <div className="p-3.5 bg-secondary/10 rounded-xl text-secondary border border-secondary/20 group-hover:bg-secondary/20 transition-all">
            <FaRobot className="text-2xl" />
          </div>
          <div className="text-left">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">3+ Years</h3>
            <p className="text-sm font-semibold text-gray-300 mb-1">Experience</p>
            <p className="text-xs text-gray-500 leading-relaxed">Designing, building, testing, and training on robotics modules and STEM systems.</p>
          </div>
        </div>

        {/* Highlight 3 */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-accent/30 flex items-start gap-4 transition-all hover:translate-y-[-5px] hover:shadow-lg hover:shadow-accent/5 group">
          <div className="p-3.5 bg-accent/10 rounded-xl text-accent border border-accent/20 group-hover:bg-accent/20 transition-all">
            <FaTrophy className="text-2xl" />
          </div>
          <div className="text-left">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">International</h3>
            <p className="text-sm font-semibold text-gray-300 mb-1">Competition Mentor</p>
            <p className="text-xs text-gray-500 leading-relaxed">Leading teams in global championships and securing podium awards.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
