
import React from 'react';
import ChartPreview from './ChartPreview.tsx';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const telegramUrl = "https://t.me/forexmarketalgosoftwer";

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-dark">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald/5 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {['1000+ Traders', 'Advanced Algorithms', 'Performance Focused'].map((badge, idx) => (
            <span key={idx} className="px-4 py-1.5 rounded-full glass text-xs font-semibold text-emerald tracking-wide flex items-center gap-2 border border-emerald/10">
              <span className="w-1.5 h-1.5 bg-emerald rounded-full animate-pulse"></span>
              {badge}
            </span>
          ))}
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]"
        >
          Smarter Trading with <br />
          <span className="text-emerald emerald-text-glow">Advanced Algo Bots</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-light"
        >
          Experience institutional-grade automated strategies designed for precision, 
          speed, and consistent performance. Trade smarter, not harder.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <a 
            href={telegramUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-emerald text-dark font-black rounded-xl hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-3 emerald-shadow shadow-emerald/50 text-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.35-.99.53-1.41.52-.46-.01-1.35-.26-2.01-.48-.81-.27-1.45-.42-1.39-.89.03-.24.36-.49.99-.75 3.88-1.69 6.46-2.8 7.74-3.35 3.68-1.57 4.44-1.84 4.94-1.85.11 0 .35.03.5.16.13.1.17.24.18.33-.01.07-.01.2-.02.2z"/>
            </svg>
            Join Our Telegram Channel
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full max-w-5xl glass rounded-3xl p-4 md:p-8 overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <div className="flex items-center justify-between mb-6 px-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              <span className="ml-4 text-xs font-mono text-gray-500">ALGO_SYSTEM_v4.2.EXEC</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-emerald bg-emerald/10 px-2 py-1 rounded">LIVE MARKET</span>
              <span className="text-xs font-mono text-gray-500">BACKTESTED 99.9%</span>
            </div>
          </div>
          <ChartPreview />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
