import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide mb-8 border border-primary/20">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                Available for new projects
              </span>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">
                Crafting <span className="text-primary italic">Digital</span> <br />
                Excellence.
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed font-medium">
                Hi, I'm <span className="text-foreground font-bold">{portfolioData.name}</span>. {portfolioData.role}.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <a
                  href="#projects"
                  className="group w-full sm:w-auto px-10 py-5 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2"
                >
                  View My Work <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="https://storage.googleapis.com/dala-prod-public-storage/attachments/b01623e7-f59a-40bf-906e-e2482a969034/1782315400776_My_CV_1_.PDF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-10 py-5 rounded-full border-2 border-primary text-primary font-bold text-lg hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center gap-2"
                >
                  Download CV <Download size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-square max-w-[500px] ml-auto overflow-hidden rounded-[3rem] border-8 border-primary/10 shadow-2xl">
              <img 
                src={portfolioData.profileImage} 
                alt={portfolioData.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
