/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Globe, Cpu } from 'lucide-react';

const About: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto px-4 py-20"
    >
      <div className="text-center mb-20">
        <h1 className="text-6xl font-display font-bold mb-6">Redefining <span className="text-accent">Innovation</span></h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto">
          Tech Mart was founded with one goal: to bring the world's most advanced technology 
          to your fingertips with a premium shopping experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="glass rounded-[3rem] p-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 text-accent">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Quality First</h3>
          <p className="text-gray-400 font-medium">Every product in our catalog undergoes rigorous testing to ensure it meets our strict performance standards.</p>
        </div>
        <div className="glass rounded-[3rem] p-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 text-blue-400">
            <Users size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">User Centric</h3>
          <p className="text-gray-400 font-medium">Our community is at the heart of everything we do. We design experiences around your digital lifestyle.</p>
        </div>
      </div>

      <div className="glass rounded-[3rem] p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] -mr-32 -mt-32" />
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Our Vision for 2026</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              As technology evolves, so do we. We're expanding our ecosystem to include sustainable 
              tech solutions and AI-integrated peripherals that seamlessly blend into your environment.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-4xl font-display font-bold text-accent">500k+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Happy Users</p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-accent">24/7</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Support</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center text-center group hover:bg-accent/5 transition-colors">
                <Globe className="text-accent mb-4" />
                <span className="text-sm font-bold">Global Shipping</span>
             </div>
             <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center text-center group hover:bg-accent/5 transition-colors">
                <Cpu className="text-accent mb-4" />
                <span className="text-sm font-bold">Cutting Edge</span>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
