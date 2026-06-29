import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Services = () => {
  return (
    <section id="services" className="py-32 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-block p-1 px-3 mb-6 rounded-lg bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            What I Offer
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Specialized <span className="text-primary">Services</span></h2>
          <p className="text-lg opacity-80 font-medium max-w-2xl mx-auto">
            Providing a wide range of digital solutions from web development to high-quality AI data annotation and media consulting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-10 rounded-3xl bg-background/5 border border-white/10 hover:bg-background/10 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground mb-8 group-hover:scale-110 transition-transform">
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="opacity-70 leading-relaxed font-medium">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
