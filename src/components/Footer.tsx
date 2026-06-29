import React from 'react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  return (
    <footer className="py-20 border-t border-border bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-center md:text-left">
          <div>
            <div className="text-3xl font-black tracking-tighter mb-4">
              {portfolioData.name.split(' ')[0]}<span className="text-primary">.</span>
            </div>
            <p className="text-sm opacity-60 font-medium max-w-xs mx-auto md:mx-0">
              Web Developer and Digital Communications Professional building solutions for a better digital world.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {portfolioData.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>

          <div className="md:text-right">
            <p className="text-sm font-bold uppercase tracking-widest opacity-40 mb-2">Based In</p>
            <p className="text-sm font-black tracking-tight">{portfolioData.location}</p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] opacity-40">
          <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          <p>Designed with Passion & Precision</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
