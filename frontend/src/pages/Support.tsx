/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Package, 
  CreditCard, 
  Wrench, 
  BookOpen,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import SupportCard from '../components/SupportCard';
import FAQItem from '../components/FAQItem';
import Button from '../components/Button';

const Support: React.FC = () => {
  const supportCards = [
    {
      title: 'Order Tracking',
      description: 'Check the status of your gadgets in real-time as they move from our lab to your door.',
      icon: Package,
      color: 'bg-accent/10 text-accent'
    },
    {
      title: 'Payments',
      description: 'Manage invoices, view transaction history, and update your secure payment methods.',
      icon: CreditCard,
      color: 'bg-purple-glow/10 text-purple-glow'
    },
    {
      title: 'Technical Fixes',
      description: 'Troubleshoot firmware issues or schedule a hardware calibration with our experts.',
      icon: Wrench,
      color: 'bg-cyan-glow/10 text-cyan-glow'
    }
  ];

  const faqs = [
    {
      question: "How long does flagship delivery take?",
      answer: "Flagship items ordered before 2 PM EST qualify for next-day priority delivery. Standard shipping typically takes 2-3 business days depending on your planetary location."
    },
    {
      question: "What is your return policy for open-box tech?",
      answer: "We offer a 30-day 'No Questions Asked' return policy even for open-box items, provided the original bio-seal is intact on internal components."
    },
    {
      question: "How do I claim my 2-year warranty?",
      answer: "Your warranty is automatically activated upon first power-up. You can initiate a claim through your Account dashboard under the 'Warranty' tab."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, Tech Mart ships to over 150 countries worldwide with fully encrypted customs documentation."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-12 md:py-20"
    >
      {/* Hero */}
      <div className="text-center mb-20">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 text-accent font-bold text-xs uppercase tracking-widest"
        >
          <HelpCircle size={14} /> Help Center
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">How can we <span className="text-gradient">help?</span></h1>
        
        <div className="max-w-2xl mx-auto relative mt-10">
          <div className="absolute inset-0 bg-accent/20 blur-3xl opacity-20" />
          <div className="relative glass rounded-3xl p-2 flex items-center">
            <Search className="ml-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search for articles, orders, or technical terms..."
              className="w-full bg-transparent border-none focus:ring-0 px-4 py-4 text-white placeholder-gray-500 outline-none"
            />
            <Button className="hidden sm:flex">Search</Button>
          </div>
        </div>
      </div>

      {/* Support Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {supportCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <SupportCard {...card} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* FAQs */}
        <section>
          <div className="flex items-center gap-3 mb-10">
            <BookOpen className="text-accent" />
            <h2 className="text-3xl font-display font-bold">Popular Questions</h2>
          </div>
          <div className="glass rounded-[3rem] p-10">
            {faqs.map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section>
          <div className="flex items-center gap-3 mb-10">
            <MessageCircle className="text-purple-glow" />
            <h2 className="text-3xl font-display font-bold">Contact Support</h2>
          </div>
          <div className="glass rounded-[3rem] p-10 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-glow/10 blur-[80px] -mr-16 -mt-16" />
            
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Order ID</label>
                  <input 
                    type="text" 
                    placeholder="#TM-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Issue Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-accent transition-colors appearance-none text-gray-400">
                    <option>General Inquiry</option>
                    <option>Technical Issue</option>
                    <option>Shipping & Delivery</option>
                    <option>Payments & Billing</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Describe your issue in detail..."
                  className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>
              <Button fullWidth size="lg" className="btn-gradient">
                Submit Request
              </Button>
            </form>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default Support;
