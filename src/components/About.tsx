import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const About = () => {
  return (
    <section id="about" className="py-32 bg-secondary/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block p-1 px-3 mb-6 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              My Story
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">
              Bridging the gap between <span className="text-primary">Communication</span> and <span className="text-primary">Technology</span>.
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {portfolioData.about}
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              My goal is to continuously grow in the fields of technology, AI, and digital innovation while contributing to projects that solve real-world problems.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-black text-primary mb-1">2+</div>
                <div className="text-sm font-bold uppercase tracking-tighter text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-black text-primary mb-1">15+</div>
                <div className="text-sm font-bold uppercase tracking-tighter text-muted-foreground">Projects Done</div>
              </div>
              <div>
                <div className="text-3xl font-black text-primary mb-1">5+</div>
                <div className="text-sm font-bold uppercase tracking-tighter text-muted-foreground">Global Partners</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2rem] overflow-hidden border-4 border-primary/20 shadow-2xl relative z-10">
              <img 
                src={portfolioData.secondaryImage}
                alt={`${portfolioData.name} - About`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/30 rounded-full blur-3xl z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
