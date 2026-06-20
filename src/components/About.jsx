
import React from 'react';
import { motion } from 'framer-motion';
import { FaCogs, FaProjectDiagram, FaChalkboardTeacher, FaRegLightbulb } from 'react-icons/fa';

export default function About() {
  const cards = [
    {
      icon: <FaCogs className="text-primary text-2xl" />,
      title: 'Robotics Engineering',
      desc: 'Hands-on construction and hardware prototyping of automated mechanisms, chassis, and custom logic controllers.',
      color: 'hover:border-primary/40'
    },
    {
      icon: <FaProjectDiagram className="text-secondary text-2xl" />,
      title: 'Embedded IoT',
      desc: 'Developing firmware and wiring schematics for microcontrollers like Arduino, ESP32, and Raspberry Pi modules.',
      color: 'hover:border-secondary/40'
    },
    {
      icon: <FaChalkboardTeacher className="text-accent text-2xl" />,
      title: 'STEM Mentorship',
      desc: 'Curating beginner-to-advanced engineering programs that cultivate creative problem solving and active teamwork.',
      color: 'hover:border-accent/40'
    },
    {
      icon: <FaRegLightbulb className="text-amber-400 text-2xl" />,
      title: 'Competition Strategy',
      desc: 'Guiding teams through rules, coding robust autonomous runs, and crafting competitive strategies for international arenas.',
      color: 'hover:border-amber-400/40'
    }
  ];

  return (
    <section id="about" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          Who I Am
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          About Me
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Bio text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 text-left"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Inspiring the Next Generation of <span className="text-gradient font-extrabold">Roboticists</span>
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            I am a dedicated Junior Robotics Engineer and STEM Educator based in Coimbatore, India. Over the past 3+ years, I have lived at the intersection of engineering and education. I specialize in breaking down complex concepts in mechanics, electronics, and coding for aspiring learners.
          </p>
          <p className="text-gray-400 leading-relaxed mb-6">
            As a mentor, my focus is not just teaching code syntax, but nurturing the engineering mindset. I have designed custom modules, guided students through advanced sensor integration, and developed deep strategies that have successfully led teams to podium finishes at prestigious global events like **MAKE X**.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Whether designing custom robot chassis, scripting automated routines, or consulting on STEM curricula, I aim to create robust, elegant solutions that solve real-world educational and technical challenges.
          </p>
        </motion.div>

        {/* Right Side: Skill focus areas */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {cards.map((card, idx) => (
            <div 
              key={idx}
              className={`glass-panel p-6 rounded-2xl border border-white/10 ${card.color} transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl group`}
            >
              <div className="mb-4 p-3 bg-white/5 rounded-xl inline-block group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h4 className="text-lg font-bold text-white mb-2 font-display">{card.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
