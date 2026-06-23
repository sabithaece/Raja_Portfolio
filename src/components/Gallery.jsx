import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaTimes, FaCamera, FaSchool, FaGraduationCap, FaRobot, FaTrophy, FaLightbulb } from 'react-icons/fa';

const galleryItems = [
  {
    id: 1,
    title: '',
    category: 'School Training',
    img: '/gallery_school1.jpg',
    desc: '',
  },
  {
    id: 2,
    title: '',
    category: 'School Training',
    img: '/gallery_school2.jpg',
    desc: '.',
  },
  {
    id: 3,
    title: '',
    category: 'School Training',
    img: '/gallery_school3.jpg',
    desc: '',
  },
  {
    id: 4,
    title: '',
    category: 'College Training',
    img: '/gallery_college1.jpg',
    desc: '',
  },
  {
    id: 5,
    title: '',
    category: 'College Training',
    img: '/gallery_college2.jpg',
    desc: '',
  },
  // {
  //   id: 6,
  //   title: '',
  //   category: 'College Training',
  //   img: '/gallery_college3.jpg',
  //   desc: '',
  // },
  {
    id: 7,
    title: '',
    category: 'Competitions',
    img: '/competion2.jpeg',
    desc: '',
  },
  {
    id: 8,
    title: '',
    category: 'Engineering',
    img: '/Engineering2 .jpeg',
    desc: '',
  },
  {
    id: 9,
    title: '',
    category: 'Victory',
    img: '/victory.jpeg',
    desc: '',
  }
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'School Training', 'College Training', 'Competitions', 'Engineering', 'Victory'];

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Background visual */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          Visual Showcase
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          Gallery & Educational Impact
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all border cursor-pointer ${
              filter === cat
                ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                : 'glass-panel border-white/10 text-gray-400 hover:text-white hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedItem(item)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 glass-panel aspect-video flex items-center justify-center hover:border-primary/30 transition-all shadow-xl"
            >
              {/* Image */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#070913]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                <span className="inline-block text-[10px] font-mono font-bold text-primary uppercase tracking-widest mb-1.5">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white mb-1.5 font-display flex items-center gap-1.5">
                  {item.title} <FaEye className="text-xs text-primary" />
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
              </div>

              {/* Quick static category icon indicator at top right */}
              <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-xl text-white/70 border border-white/5 opacity-80 group-hover:opacity-0 transition-opacity">
                {item.category === 'School Training' && <FaSchool className="text-sm text-cyan-400" />}
                {item.category === 'College Training' && <FaGraduationCap className="text-sm text-purple-400" />}
                {item.category === 'Competitions' && <FaRobot className="text-sm text-rose-400" />}
                {item.category === 'Engineering Projects & Engineering Activities' && <FaLightbulb className="text-sm text-yellow-400" />}
                {item.category === 'Awards' && <FaTrophy className="text-sm text-amber-400" />}
                {item.category !== 'School Training' && item.category !== 'College Training' && item.category !== 'Competitions' && item.category !== 'Engineering Projects & Engineering Activities' && item.category !== 'Awards' && <FaCamera className="text-sm" />}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-55 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-2xl cursor-default"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all border border-white/10 hover:border-white/20 z-10"
                aria-label="Close image lightbox"
              >
                <FaTimes />
              </button>

              {/* Lightbox Content */}
              <div className="flex flex-col">
                <div className="aspect-video w-full bg-black/40">
                  <img 
                    src={selectedItem.img} 
                    alt={selectedItem.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 text-left bg-[#0d111e]">
                  <span className="inline-block text-xs font-mono font-semibold text-primary uppercase tracking-widest mb-2 bg-primary/10 px-2.5 py-1 rounded-md">
                    {selectedItem.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-3 font-display">
                    {selectedItem.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {selectedItem.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
