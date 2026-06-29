import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import * as Sonner from 'sonner';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    Sonner.toast.success("Message sent! I'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block p-1 px-3 mb-6 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                Get In Touch
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Let's build something <span className="text-primary">extraordinary</span> together.</h2>
              <p className="text-lg text-muted-foreground mb-12 font-medium">
                Whether you have a specific project in mind or just want to explore possibilities, I'm here to help you achieve your goals.
              </p>

              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest mb-1">Email Me</p>
                    <a href={`mailto:${portfolioData.email}`} className="text-xl font-bold hover:text-primary transition-colors">{portfolioData.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest mb-1">Call Me</p>
                    <p className="text-xl font-bold">{portfolioData.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest mb-1">Visit Me</p>
                    <p className="text-xl font-bold">{portfolioData.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-16 border-t border-border flex items-center gap-8">
                <p className="font-bold uppercase tracking-widest text-xs text-muted-foreground">Follow Me</p>
                <div className="flex gap-6">
                  <a href="https://github.com/Aldoma001" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground transition-all">
                    <Github size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/alfred-ubandoma/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground transition-all">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="p-8 md:p-12 rounded-[2.5rem] bg-secondary/5 border border-border shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent" />
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest opacity-60">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="Alfred Ubandoma"
                        className="w-full px-6 py-4 rounded-2xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest opacity-60">Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="alfred@example.com"
                        className="w-full px-6 py-4 rounded-2xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-60">Subject</label>
                    <input
                      required
                      type="text"
                      placeholder="How can I help you?"
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-60">Your Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Let's talk about your vision..."
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-medium"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-5 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
                  >
                    Send Proposal <Send size={20} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
