import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaCrown, FaGlobe } from 'react-icons/fa';

const achievements = [
  {
    title: 'MAKE X China',
    award: 'Best Team Award',
    icon: <FaCrown className="text-amber-400 text-3xl" />,
    glowColor: 'group-hover:shadow-amber-500/10 hover:border-amber-500/30',
    description: 'Led the student delegation to China, securing the highly coveted Best Team recognition against top-tier global entries.',
    bullets: [
      'Engineered high-speed autonomous line-following algorithms.',
      'Designed custom gear ratios to maximize mechanical lift speed.',
      'Secured maximum score on team-coordination challenges.'
    ]
  },
  {
    title: 'MAKE X Abu Dhabi',
    award: '5 Podium Awards',
    icon: <FaTrophy className="text-rose-400 text-3xl" />,
    glowColor: 'group-hover:shadow-rose-500/10 hover:border-rose-500/30',
    description: 'Mentored and coached multiple student teams to dominate the tournament, securing 5 separate podium positions.',
    bullets: [
      'Swept multiple gold and silver spots across divisions.',
      'Programmed ultrasonic multi-sensor obstacle evasion routines.',
      'Achieved 100% repeatability in target sorting autonomous runs.'
    ]
  },
  {
    title: 'MAKE X Bali',
    award: 'Best Team & Runner Up',
    icon: <FaMedal className="text-cyan-400 text-3xl" />,
    glowColor: 'group-hover:shadow-cyan-500/10 hover:border-cyan-500/30',
    description: 'Won the top-tier Best Team plaque and took home the overall championship Runner-Up trophy in Bali, Indonesia.',
    bullets: [
      'Engineered adaptive claw grabbers for precise object loading.',
      'Fine-tuned PID controllers for ultra-smooth trajectory tracking.',
      'Overcame hardware failures under pressure in the final matches.'
    ]
  },
  {
    title: 'MAKE X Shenzhen',
    award: 'Best Cultural Award',
    icon: <FaGlobe className="text-purple-400 text-3xl" />,
    glowColor: 'group-hover:shadow-purple-500/10 hover:border-purple-500/30',
    description: 'Honored with the Best Cultural Award at the Shenzhen World Finals for exemplary cross-border collaboration and presentation.',
    bullets: [
      'Showcased localized STEM kits to over 20+ participating nations.',
      'Facilitated alliance strategy discussions with international partners.',
      'Awarded for outstanding team spirit and technical presentation.'
    ]
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          My Accomplishments
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          Awards & Achievements
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`glass-panel p-8 rounded-3xl border border-white/10 ${item.glowColor} transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between group`}
          >
            <div>
              {/* Header inside card */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white font-display mb-1 text-left group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gradient-cyan-purple font-mono font-bold text-sm tracking-wider uppercase text-left">
                    {item.award}
                  </p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6 text-left">
                {item.description}
              </p>

              {/* Highlights */}
              <div className="space-y-3">
                {item.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-3 text-left text-xs font-semibold text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>{bullet}</span>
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
