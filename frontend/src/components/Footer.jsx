import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Mail, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-velocity-black border-t border-velocity-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img 
                src="/images/ssp_logo.png" 
                alt="SSP Super Bikes Logo" 
                className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
              <span className="font-heading font-black text-lg tracking-wider text-white">
                SSP <span className="text-velocity-red">SUPER BIKES</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover the absolute peak of two-wheeled performance. Compare the finest super-sport machines from Ducati, Kawasaki, Yamaha, and more.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-white/5 hover:bg-velocity-red hover:text-white text-gray-400 rounded-sm transition-all duration-300" title="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-velocity-red hover:text-white text-gray-400 rounded-sm transition-all duration-300" title="YouTube">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-velocity-red hover:text-white text-gray-400 rounded-sm transition-all duration-300" title="X (Twitter)">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white mb-4 border-b border-velocity-red/20 pb-2">
              Discovery
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-semibold">
              <li>
                <Link to="/bikes" className="hover:text-velocity-red transition-colors duration-300">
                  All Sports Bikes
                </Link>
              </li>
              <li>
                <Link to="/bikes?brand=Ducati" className="hover:text-velocity-red transition-colors duration-300">
                  Ducati Performance
                </Link>
              </li>
              <li>
                <Link to="/bikes?brand=Kawasaki" className="hover:text-velocity-red transition-colors duration-300">
                  Kawasaki Hypersport
                </Link>
              </li>
              <li>
                <Link to="/bikes?brand=Yamaha" className="hover:text-velocity-red transition-colors duration-300">
                  Yamaha Racing
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white mb-4 border-b border-velocity-red/20 pb-2">
              Platform Info
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-semibold">
              <li>
                <span className="hover:text-white transition-colors duration-300 cursor-default">
                  Built with React & Tailwind
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-300 cursor-default">
                  Framer Motion Animations
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-300 cursor-default">
                  Node.js / Express Backend
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors duration-300 cursor-default">
                  Local / MongoDB Database
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white mb-4 border-b border-velocity-red/20 pb-2">
              Launch Control
            </h4>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Get notified of the latest launches, specifications, and speed benchmarks.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-white/5 border border-velocity-border focus:border-velocity-red focus:outline-none px-4 py-3 text-xs tracking-wider font-semibold rounded-sm text-white placeholder-gray-500"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-velocity-red hover:bg-velocity-redHover text-white flex items-center justify-center transition-all duration-300 rounded-sm"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-velocity-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} SSP Super Bikes. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-velocity-red transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-velocity-red transition-all">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
