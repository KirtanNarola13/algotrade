
import React from 'react';

const features = [
  {
    title: "Fully Automated Signals",
    description: "Receive high-accuracy signals directly processed by our cloud engine without manual intervention.",
    icon: "🤖"
  },
  {
    title: "Risk-Controlled Entries",
    description: "Never over-leverage. Every entry is calculated based on current market volatility and account size.",
    icon: "🛡️"
  },
  {
    title: "Backtested Strategies",
    description: "All our algorithms go through years of backtesting across diverse market conditions before going live.",
    icon: "📊"
  },
  {
    title: "Real-Time Alerts",
    description: "Get instant notifications on your mobile device for entries, exits, and strategy updates.",
    icon: "⚡"
  },
  {
    title: "Telegram Integration",
    description: "Seamless synchronization with our Telegram channel for direct access to our trading community.",
    icon: "🔗"
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-[0.2em] text-emerald uppercase mb-4">Competitive Advantage</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white">Why Choose Our System?</h3>
          </div>
          <p className="text-gray-400 max-w-sm text-sm md:text-base italic border-l-2 border-emerald pl-4 font-light">
            Designed by institutional quant developers for retail traders who demand professional results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="glass p-1 rounded-2xl group relative">
              <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald/0 via-emerald/20 to-emerald/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
              <div className="relative bg-dark/90 p-8 rounded-2xl h-full flex flex-col items-start gap-4">
                <span className="text-3xl mb-2">{feature.icon}</span>
                <h4 className="text-xl font-bold text-white">{feature.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
          <div className="glass p-8 rounded-2xl bg-gradient-to-br from-emerald/20 to-transparent flex flex-col justify-center items-center text-center border-emerald/10">
            <h4 className="text-xl font-bold text-emerald mb-2">Ready to Start?</h4>
            <p className="text-white/80 text-sm mb-6">Join 1000+ active traders today.</p>
            <a href="https://t.me/forexmarketalgosoftwer" className="w-full py-3 bg-emerald text-dark font-bold rounded-xl hover:scale-105 transition-transform text-center">Get Access</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
