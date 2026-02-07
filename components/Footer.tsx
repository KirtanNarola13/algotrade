
import React from 'react';

const Footer: React.FC = () => {
  const telegramUrl = "https://t.me/forexmarketalgosoftwer";

  return (
    <footer className="py-12 bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-emerald rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tighter text-white">ALGO<span className="text-emerald uppercase">Trade</span></span>
            </div>
            <a 
              href={telegramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-emerald text-sm hover:underline flex items-center gap-1 font-medium"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.35-.99.53-1.41.52-.46-.01-1.35-.26-2.01-.48-.81-.27-1.45-.42-1.39-.89.03-.24.36-.49.99-.75 3.88-1.69 6.46-2.8 7.74-3.35 3.68-1.57 4.44-1.84 4.94-1.85.11 0 .35.03.5.16.13.1.17.24.18.33-.01.07-.01.2-.02.2z"/>
              </svg>
              Join us on Telegram
            </a>
          </div>

          <div className="flex gap-8 text-xs font-semibold text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-emerald transition-colors underline decoration-white/5 underline-offset-4">Privacy Policy</a>
            <a href="#" className="hover:text-emerald transition-colors underline decoration-white/5 underline-offset-4">Terms of Service</a>
            <a href="#" className="hover:text-emerald transition-colors underline decoration-white/5 underline-offset-4">Risk Disclosure</a>
          </div>

          <div className="text-xs text-gray-600 font-mono text-center md:text-right">
            &copy; {new Date().getFullYear()} ALGOTRADE PREMIUM.<br />
            INSTITUTIONAL GRADE ALGORITHMS.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
