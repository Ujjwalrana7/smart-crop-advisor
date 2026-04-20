import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiArrowRightLine, RiPlantLine, RiMoneyDollarCircleLine, RiShieldLine } from 'react-icons/ri';

const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-card p-6 flex flex-col gap-4"
  >
    <div className="w-12 h-12 rounded-xl bg-leaf-500/20 text-leaf-400 flex items-center justify-center text-2xl">
      {icon}
    </div>
    <h3 className="text-xl font-bold font-display">{title}</h3>
    <p className="text-white/60 leading-relaxed text-sm">
      {description}
    </p>
  </motion.div>
);

const Landing = () => {
  return (
    <div className="flex flex-col gap-24 py-12">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center text-center gap-8 max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="tag-green mb-4 animate-bounce-slow"
        >
          Supporting Sustainable Agriculture
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-black font-display tracking-tight leading-tight"
        >
          Maximize Your <span className="text-gradient">Crop Yield</span> with AI Intelligence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
        >
          Join the mission for <span className="text-leaf-400 font-semibold">SDG 1: No Poverty</span>. 
          Use advanced machine learning to predict harvests, optimize fertilizer usage, and secure a better future for your farm.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <Link to="/predict" className="btn-primary flex items-center gap-2 group">
            Start Prediction 
            <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="btn-secondary">Learn More</button>
        </motion.div>

        {/* Floating background elements */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-leaf-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Stats/Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto w-full px-4">
        <FeatureCard 
          icon={<RiPlantLine />}
          title="Precise Prediction"
          description="Leverage Linear Regression and Random Forest models to get highly accurate yield forecasts based on real-time soil and climate data."
          delay={0.5}
        />
        <FeatureCard 
          icon={<RiMoneyDollarCircleLine />}
          title="Income Estimation"
          description="Plan your finances better with integrated market price analysis and yield multiplication for clear income projections."
          delay={0.6}
        />
        <FeatureCard 
          icon={<RiShieldLine />}
          title="Risk Mitigation"
          description="Receive actionable alerts on rainfall and temperature fluctuations to protect your investment before it's too late."
          delay={0.7}
        />
      </section>

      {/* CTA Section */}
      <section className="glass-card-dark p-12 max-w-7xl mx-auto w-full text-center flex flex-col items-center gap-6 relative overflow-hidden">
         <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold font-display mb-4">Empowering Small-Scale Farmers</h2>
            <p className="text-white/60 mb-8">
              Our tool is designed for the underserved agricultural communities, helping them move from uncertainty to data-driven prosperity.
            </p>
            <Link to="/predict" className="tag-yellow text-sm hover:scale-105 transition-transform cursor-pointer">
              Begin your journey with AI advisor &rarr;
            </Link>
         </div>
         {/* Background pattern */}
         <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2d9e2d 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
         </div>
      </section>
    </div>
  );
};

export default Landing;
