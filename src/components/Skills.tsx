import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
  return (
    <section id="skills" className="py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block p-1 px-3 mb-4 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              Capabilities
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">My Professional <span className="text-primary">Skillset</span></h2>
          </div>
          <p className="text-muted-foreground max-w-sm font-medium">
            Combining technical expertise with creative media skills to deliver comprehensive digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Technical Skills - Progress Bars */}
          <div className="space-y-10">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-primary rounded-full" /> Technical Expertise
            </h3>
            <div className="space-y-8">
              {portfolioData.skills.technical.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="font-bold tracking-tight">{skill.name}</span>
                    <span className="text-sm font-black text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Media & Professional Skills - Grid Cards */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" /> Media & Creative
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {portfolioData.skills.media.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 rounded-2xl bg-secondary/5 border border-border hover:border-primary/50 transition-all text-center group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <skill.icon size={20} />
                    </div>
                    <p className="text-xs font-bold leading-tight uppercase tracking-tighter">{skill.name}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" /> Professional Skills
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {portfolioData.skills.professional.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                      <skill.icon size={18} />
                    </div>
                    <span className="font-bold text-sm tracking-tight">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
