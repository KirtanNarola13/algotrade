
import React from 'react';

const testimonials = [
  {
    name: "Rajesh Kulkarni",
    role: "IT Professional, Bangalore",
    content: "Being in a demanding software job, I couldn't track Nifty and Bank Nifty moves during office hours. This bot has been a game-changer. The risk-reward ratio is strictly followed, and I don't have to worry about emotional trading anymore.",
    avatar: "https://i.pravatar.cc/150?u=rajesh"
  },
  {
    name: "Priya Sharma",
    role: "Swing Trader",
    content: "What I love about this system is the transparency. Most signal providers just give 'calls', but this algo actually follows a backtested logic. My capital protection has improved significantly since I started using these automated signals.",
    avatar: "https://i.pravatar.cc/150?u=priya"
  },
  {
    name: "Amit Verma",
    role: "Business Owner, Delhi",
    content: "The Telegram integration is super fast. I get the alerts instantly on my phone, and the logic behind entries is very sound. It's not about 100% accuracy, it's about the consistency and discipline the bot brings to my portfolio.",
    avatar: "https://i.pravatar.cc/150?u=amit"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-emerald uppercase mb-4">Community Feedback</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">Trust from Indian Traders</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass p-8 rounded-3xl flex flex-col justify-between hover:border-emerald/20 transition-colors duration-300">
              <div>
                <div className="flex gap-1 text-emerald mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 italic mb-8 leading-relaxed font-light">"{t.content}"</p>
              </div>
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer border border-white/10" 
                />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-emerald text-xs font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
