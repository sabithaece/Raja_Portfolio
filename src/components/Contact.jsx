import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaCopy, FaCheck } from 'react-icons/fa';

export default function Contact() {
  const [copiedType, setCopiedType] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactDetails = [
    {
      type: 'Location',
      value: 'Coimbatore, India',
      sub: 'Available for international travel & relocation',
      icon: <FaMapMarkerAlt className="text-xl" />,
      actionLabel: 'View Map',
      action: () => window.open('https://maps.google.com/?q=Coimbatore,+India', '_blank')
    },
    {
      type: 'Email',
      value: '7krajapradhap@gmail.com',
      sub: 'Send a direct inquiry anytime',
      icon: <FaEnvelope className="text-xl" />,
      actionLabel: 'Copy',
      action: () => handleCopy('7krajapradhap@gmail.com', 'Email')
    },
    {
      type: 'Phone',
      value: '+91 7708200117',
      sub: 'Call / WhatsApp for direct contact',
      icon: <FaPhoneAlt className="text-xl" />,
      actionLabel: 'Copy',
      action: () => handleCopy('+917708200117', 'Phone')
    }
  ];

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Background visual */}
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent font-bold text-sm tracking-widest uppercase mb-2 font-mono"
        >
          Get in Touch
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white font-display"
        >
          Contact Me
        </motion.h2>
        <div className="w-16 h-1 bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        {/* Left Side: Contact Information Cards */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          <div className="mb-2">
            <h3 className="text-2xl font-bold text-white mb-2 font-display">Let's Connect</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Have a competition team that needs mentorship, or want to discuss curriculum design or hardware engineering roles? Drop a message or copy my direct contact details.
            </p>
          </div>

          {contactDetails.map((detail, idx) => (
            <div 
              key={idx}
              className="glass-panel p-5 rounded-2xl border border-white/10 flex items-start justify-between gap-4 hover:border-primary/20 transition-all shadow-md group"
            >
              <div className="flex gap-4">
                <div className="p-3 bg-white/5 group-hover:bg-primary/10 group-hover:text-primary rounded-xl text-gray-300 border border-white/5 transition-all self-start">
                  {detail.icon}
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-1">{detail.type}</h4>
                  <p className="text-base font-bold text-white font-display mb-1">{detail.value}</p>
                  <p className="text-xs text-gray-400">{detail.sub}</p>
                </div>
              </div>

              {/* Action Button (View Map or Copy) */}
              <button
                onClick={detail.action}
                className="px-3 py-1.5 glass-panel-light hover:bg-white/10 rounded-lg text-xs font-semibold text-gray-300 hover:text-white border border-white/5 transition-all flex items-center gap-1.5 self-center shrink-0 cursor-pointer"
              >
                {detail.actionLabel === 'Copy' ? (
                  copiedType === detail.type ? (
                    <>
                      <FaCheck className="text-accent" /> Copied
                    </>
                  ) : (
                    <>
                      <FaCopy /> Copy
                    </>
                  )
                ) : (
                  detail.actionLabel
                )}
              </button>
            </div>
          ))}
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl relative">
            <h3 className="text-xl font-bold text-white mb-6 font-display">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-[#0d1222]/80 border border-white/5 hover:border-white/15 focus:border-primary/60 rounded-xl text-white placeholder-gray-500 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/20"
                  />
                </div>
                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 bg-[#0d1222]/80 border border-white/5 hover:border-white/15 focus:border-primary/60 rounded-xl text-white placeholder-gray-500 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={handleInputChange}
                  placeholder="Inquiry topic"
                  className="w-full px-4 py-3 bg-[#0d1222]/80 border border-white/5 hover:border-white/15 focus:border-primary/60 rounded-xl text-white placeholder-gray-500 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/20"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or role details..."
                  className="w-full px-4 py-3 bg-[#0d1222]/80 border border-white/5 hover:border-white/15 focus:border-primary/60 rounded-xl text-white placeholder-gray-500 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/20 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-accent to-primary text-white font-bold rounded-xl hover:opacity-95 disabled:opacity-50 transition-all shadow-lg shadow-accent/20 hover:shadow-accent/30 cursor-pointer flex justify-center items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>

            {/* Success toast */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-accent/90 border border-accent text-white text-center text-sm font-semibold shadow-lg backdrop-blur-md"
                >
                  Thank you! Your message has been sent successfully.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Footer copyright */}
      <div className="mt-24 pt-8 border-t border-white/5 text-center text-xs text-gray-500 font-mono">
        &copy; {new Date().getFullYear()} RAJAPRADHAP K. All Rights Reserved. Designed with Premium Glassmorphism.
      </div>
    </section>
  );
}
