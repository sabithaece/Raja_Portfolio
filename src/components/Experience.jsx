import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';

const experiences = [
  {
    role: 'Senior STEM & Robotics Mentor',
    company: 'International Robotics Academy',
    period: '2024 - Present',
    description: 'Guiding advanced students through complex mechanical design and microcontroller firmware development.',
    bullets: [
      'Mentored over 400+ students in robot kinematics, sensor feedback arrays, and C/C++ firmware coding.',
      'Led competition teams to multiple international podium wins, configuring fast autonomous trajectories.',
      'Created ESP32-based Internet-of-Things (IoT) curriculum combining sensor dashboards and node automation.'
    ]
  },
  {
    role: 'STEM & Robotics Trainer',
    company: 'Robotics Education Hub / STEM Lab',
    period: '2023 - 2024',
    description: 'Delivered interactive classroom lectures and practical labs on foundational mechanics and coding blocks.',
    bullets: [
      'Trained 300+ students using LEGO SPIKE Prime, Makeblock modules, and block-based Scratch logic.',
      'Coached teams for the MAKE X China competition, winning the prestigious Best Team Award.',
      'Configured and maintained local STEM Lab equipment, calibrating sensors and microcontrollers for daily labs.'
    ]
  },
  {
    role: 'Senior Robotics Engineer & Content Developer',
    company: 'Prototyping Labs & Solutions',
    period: '2022 - 2023',
    description: 'Designed hardware enclosures, wired electronic controller boards, and authored foundational curricula.',
    bullets: [
      'Assembled custom robot chassis, integrating motor controllers, ultrasonic, infrared, and gyro sensors.',
      'Wrote code scripts and testing routines to verify sensor calibration and motor control accuracy.',
      'Developed 50+ hands-on lesson plans outlining simple gear mechanisms, link joints, and basic loops.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 md:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          My Career Path
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          Professional Experience
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full" />
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Dot Icon */}
            <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#070913] border-2 border-primary flex items-center justify-center text-primary shadow-lg shadow-primary/20">
              <FaBriefcase className="text-xs" />
            </div>

            {/* Left Column (Desktop Only): Dates */}
            <div className="hidden md:block absolute -left-36 top-2 text-right w-24">
              <span className="text-sm font-semibold text-primary font-mono flex items-center justify-end gap-1.5">
                <FaCalendarAlt className="text-xs" /> {exp.period}
              </span>
            </div>

            {/* Experience Card */}
            <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 hover:border-primary/20 transition-all hover:shadow-xl group">
              {/* Header inside card */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors font-display">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-gray-400 font-semibold">{exp.company}</p>
                </div>
                {/* Mobile Date display */}
                <div className="md:hidden self-start">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/10">
                    <FaCalendarAlt /> {exp.period}
                  </span>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-6 text-left italic border-l-2 border-primary/30 pl-3">
                {exp.description}
              </p>

              {/* Accomplishments */}
              <ul className="space-y-3.5 text-left text-sm text-gray-400">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3">
                    <FaCheckCircle className="text-primary mt-0.5 shrink-0 text-base" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
