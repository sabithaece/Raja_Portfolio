import React from 'react';
import { motion } from 'framer-motion';
import { FaCogs, FaCode, FaDraftingCompass, FaUserShield } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Robotics & Hardware',
    icon: <FaCogs className="text-primary text-xl" />,
    skills: [
      { name: 'Arduino / ESP32', level: 95 },
      { name: 'Makeblock / mBot Series', level: 95 },
      { name: 'LEGO SPIKE Prime / Mindstorms', level: 90 },
      { name: 'Raspberry Pi', level: 85 },
      { name: 'Sensor Integration & Wiring', level: 92 },
    ]
  },
  {
    title: 'Software & Programming',
    icon: <FaCode className="text-secondary text-xl" />,
    skills: [
      { name: 'C / C++ (Embedded)', level: 90 },
      { name: 'Python', level: 82 },
      { name: 'Block-Based Coding (Scratch)', level: 95 },
      { name: 'Robot Operating System (ROS)', level: 70 },
      { name: 'mBlock / mCreate (Blockly)', level: 92 },
    ]
  },
  {
    title: 'Engineering & Fabrication',
    icon: <FaDraftingCompass className="text-accent text-xl" />,
    skills: [
      { name: 'Hardware Prototyping', level: 88 },
      { name: 'CAD / 3D Printing (Tinkercad/Fusion360)', level: 75 },
      { name: 'Circuit Troubleshooting', level: 85 },
      { name: 'Mechanical Assembly', level: 90 },
    ]
  },
  {
    title: 'Mentorship & Pedagogy',
    icon: <FaUserShield className="text-amber-400 text-xl" />,
    skills: [
      { name: 'Competition Strategy & Rules', level: 96 },
      { name: 'STEM Curriculum Development', level: 92 },
      { name: 'Student Group Dynamics', level: 90 },
      { name: 'Technical Presentation', level: 88 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary/5 blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-secondary font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          My Capabilities
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          Skills & Expertise
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-white/15 shadow-xl flex flex-col justify-between"
          >
            <div>
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="p-2 bg-white/5 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white font-display">{category.title}</h3>
              </div>

              {/* Skills Bars */}
              <div className="space-y-5">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2 text-left">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-gray-300">{skill.name}</span>
                      <span className="font-mono text-xs text-primary">{skill.level}%</span>
                    </div>
                    {/* Track */}
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      {/* Filler */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: sIdx * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
