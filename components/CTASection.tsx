
import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  const telegramUrl = "https://t.me/forexmarketalgosoftwer";

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-emerald/10 blur-[150px] -z-10 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter"
        >
          Ready to Trade Smarter?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg mb-12 max-w-xl mx-auto font-light leading-relaxed"
        >
          Join our elite community of algorithmic traders and receive premium signals, 
          market analysis, and strategy updates directly on your Telegram.
        </motion.p>

        <motion.a 
          href={telegramUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="group relative inline-flex items-center justify-center"
        >
          <div className="absolute -inset-1 bg-emerald rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative px-12 py-5 bg-emerald text-dark font-black text-xl rounded-2xl flex items-center gap-3 transition-transform group-hover:scale-[1.02]">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.35-.99.53-1.41.52-.46-.01-1.35-.26-2.01-.48-.81-.27-1.45-.42-1.39-.89.03-.24.36-.49.99-.75 3.88-1.69 6.46-2.8 7.74-3.35 3.68-1.57 4.44-1.84 4.94-1.85.11 0 .35.03.5.16.13.1.17.24.18.33-.01.07-.01.2-.02.2z"/>
            </svg>
            Access Telegram Now
          </div>
        </motion.a>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex items-center justify-center gap-8 grayscale"
        >
          <img src="https://picsum.photos/120/40?random=11" alt="Partner 1" className="opacity-60" />
          <img src="https://picsum.photos/120/40?random=12" alt="Partner 2" className="opacity-60" />
          <img src="https://picsum.photos/120/40?random=13" alt="Partner 3" className="opacity-60" />
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
