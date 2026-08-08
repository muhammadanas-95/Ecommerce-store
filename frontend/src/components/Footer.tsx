/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Github } from 'lucide-react';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-white/5 py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link to="/" className="text-xl font-display font-bold">
            TECH<span className="text-accent">MART</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Pushing the boundaries of technology with premium gadgets and seamless user experiences.
          </p>
          <div className="flex gap-4">
            <Facebook className="w-5 h-5 text-gray-500 hover:text-accent cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-gray-500 hover:text-accent cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-gray-500 hover:text-accent cursor-pointer transition-colors" />
            <Github className="w-5 h-5 text-gray-500 hover:text-accent cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-accent transition-colors">Products</Link></li>
            <li><Link to="/cart" className="hover:text-accent transition-colors">Cart</Link></li>
            <li><Link to="/login" className="hover:text-accent transition-colors">Account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-accent transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Returns</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Order Status</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Gift Cards</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Need Help?</h4>
          <p className="text-sm text-gray-400 mb-6">Our flagship concierge is available 24/7 to assist with your technical needs.</p>
          <Link to="/support">
            <Button variant="outline" size="sm" fullWidth>
              Visit Help Center
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Tech Mart Inc. All rights reserved. Built with precision.
      </div>
    </footer>
  );
};

export default Footer;
