/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Smile } from 'lucide-react';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 glass rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10"
          >
            {/* Header */}
            <div className="bg-accent p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageSquare className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Live Support</h4>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[10px] text-white/80 font-bold uppercase tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="h-96 p-6 overflow-y-auto space-y-4 flex flex-col no-scrollbar">
              <div className="bg-white/5 self-start p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                <p className="text-sm">Hello! How can we help you today with your tech journey? 👋</p>
                <span className="text-[10px] text-gray-500 mt-2 block font-bold">Tech Mart Bot</span>
              </div>
              {/* Dummy response */}
              <div className="bg-accent/10 border border-accent/20 self-end p-4 rounded-2xl rounded-tr-none max-w-[80%]">
                <p className="text-sm text-accent">I have a question about my recent order.</p>
                <span className="text-[10px] text-accent/60 mt-2 block font-bold text-right">You</span>
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-accent"
                />
                <button className="absolute right-12 text-gray-500 hover:text-accent">
                  <Smile size={18} />
                </button>
                <button className="p-3 bg-accent text-primary rounded-xl hover:scale-105 transition-transform shrink-0">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-500 ${
          isOpen ? 'bg-white text-primary rotate-90 scale-90' : 'bg-accent text-primary glow-blue'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
