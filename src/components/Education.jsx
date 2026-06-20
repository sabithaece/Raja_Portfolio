import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const educationData = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    major: 'Electronics and communication Engineering',
    institution: 'Affiliated Anna University College',
    location: 'Coimbatore, Tamil Nadu, India',
    period: '2019 - 2023',
    description: 'Specialized in robot kinematics, control systems, electronic instrumentation, and microcontrollers.',
    highlights: 'Completed major project on Autonomous Obstacle Avoidance Rover using ESP32.'
  },
  {
    degree: 'Specialized Certifications',
    major: 'Embedded Systems, IoT & STEM Pedagogy',
    institution: 'Advanced Technical Certifications',
    location: 'Coimbatore / Online Credentials',
    period: '2023 - 2024',
    description: 'Completed extensive training modules covering ESP32 architecture, Python scripts, and child safety pedagogies.',
    highlights: 'Certified Mentor for LEGO SPIKE Prime & Makeblock Advanced robotics modules.'
  }
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          My Foundation
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          Education & Credentials
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Cards Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {educationData.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-secondary/20 transition-all hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group"
          >
            <div>
              {/* Header: cap icon and Date */}
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-secondary/15 rounded-xl text-secondary border border-secondary/15 group-hover:bg-secondary/20 transition-colors">
                  <FaGraduationCap className="text-2xl" />
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-gray-400 bg-white/5 border border-white/5 px-3 py-1 rounded-full">
                  <FaCalendarAlt /> {edu.period}
                </span>
              </div>

              {/* Degrees */}
              <h3 className="text-2xl font-bold text-white mb-1 font-display group-hover:text-secondary transition-colors">
                {edu.degree}
              </h3>
              <p className="text-primary font-medium text-sm mb-4">{edu.major}</p>
              
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {edu.description}
              </p>
              
              <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 font-semibold">
                <FaMapMarkerAlt /> {edu.location}
              </div>
            </div>

            {/* Highlights banner inside card */}
            <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3 mt-auto">
              <FaAward className="text-amber-400 text-lg shrink-0 mt-0.5" />
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                {edu.highlights}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
