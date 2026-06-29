import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block p-1 px-3 mb-4 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              My Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Recent <span className="text-primary">Projects</span></h2>
          </div>
          <p className="text-muted-foreground max-w-sm font-medium">
            A showcase of my work in web development, graphic design, and AI data annotation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-secondary/5 rounded-[2rem] border border-border overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 text-center">
                  <p className="text-white font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {project.description}
                  </p>
                </div>
                <a 
                  href={project.link} 
                  className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500"
                >
                  <ArrowUpRight size={24} />
                </a>
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] uppercase font-black tracking-[0.1em] px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-black mb-2 group-hover:text-primary transition-colors tracking-tight">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
