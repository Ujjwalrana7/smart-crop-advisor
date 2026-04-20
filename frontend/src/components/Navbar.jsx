import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiLeafLine, RiDashboardLine, RiHomeLine } from 'react-icons/ri';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: <RiHomeLine className="text-xl" /> },
    { name: 'Predict & Advise', path: '/predict', icon: <RiDashboardLine className="text-xl" /> },
  ];

  return (
    <nav className="sticky top-4 z-50 mx-auto max-w-7xl px-4 pointer-events-none">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card flex items-center justify-between px-6 py-4 pointer-events-auto"
      >
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-lg bg-leaf-500/20 text-leaf-400 group-hover:scale-110 transition-transform">
            <RiLeafLine className="text-2xl" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
            Smart Crop <span className="text-leaf-400">Advisor</span>
          </span>
        </Link>

        <div className="flex gap-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-leaf-500/20 text-leaf-400 font-semibold'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="hidden md:block text-sm">{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="tag-green">SDG 1: No Poverty</div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
