/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-20"
    >
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Get in <span className="text-accent">Touch</span></h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Have a question about a product or order? Our technical support team is standing by to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="glass rounded-[2.5rem] p-8 flex items-start gap-6">
            <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0 text-accent">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="font-bold mb-1">Email Us</h4>
              <p className="text-sm text-gray-500 mb-2">Typically responds within 2 hours.</p>
              <p className="text-accent font-medium">support@techmart.io</p>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-8 flex items-start gap-6">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center shrink-0 text-blue-400">
              <Phone size={24} />
            </div>
            <div>
              <h4 className="font-bold mb-1">Call Us</h4>
              <p className="text-sm text-gray-500 mb-2">Mon - Fri, 9am - 6pm EST.</p>
              <p className="text-white font-medium">+1 (888) tech-mart</p>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-8 flex items-start gap-6">
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center shrink-0 text-purple-400">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold mb-1">Location</h4>
              <p className="text-sm text-gray-500 mb-2">Our flagship showroom.</p>
              <p className="text-white font-medium">Silicone Valley, CA 94025</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="glass rounded-[3rem] p-10 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="text-accent" />
              <h2 className="text-2xl font-bold">Send a Message</h2>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">How can we help?</label>
                <textarea 
                  rows={6}
                  placeholder="Tell us about your technical inquiry..."
                  className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>
              <div className="md:col-span-2">
                <Button fullWidth size="lg" className="py-5">
                  Send Message <Send className="ml-2" size={18} />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
