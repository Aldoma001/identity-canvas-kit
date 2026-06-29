import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Certifications = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="bg-primary/5 rounded-[3rem] p-12 md:p-20 border border-primary/10 relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Award size={200} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block p-1 px-3 mb-6 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                Verification
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Expertise & <br /><span className="text-primary">Certifications</span></h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-medium">
                I believe in lifelong learning and continuous professional development to stay ahead in the rapidly evolving digital landscape.
              </p>
              
              <div className="space-y-4">
                {portfolioData.certifications.map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      <CheckCircle2 size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               <div className="p-8 rounded-3xl bg-background border border-border shadow-xl shadow-primary/5 text-center">
                  <div className="text-4xl font-black text-primary mb-2">100%</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Dedication</div>
               </div>
               <div className="p-8 rounded-3xl bg-background border border-border shadow-xl shadow-primary/5 text-center mt-8">
                  <div className="text-4xl font-black text-primary mb-2">Top</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Quality</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
