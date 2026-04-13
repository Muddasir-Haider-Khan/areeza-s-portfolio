import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiUsers, FiServer, FiCode } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import Magnetic from '../ui/Magnetic';

const FeaturedProject = () => {
  return (
    <section id="projects" className="section-padding bg-surface relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <SectionHeading
          title="Featured Product"
          subtitle="A high-performance digital engine architected for scale and business impact."
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="group relative glass-material-elevated rounded-[3rem] overflow-hidden border border-white/5 transition-all duration-700 hover:border-primary/30 z-10"
        >
          {/* Subtle Accent Glow on Hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <div className="p-10 md:p-16 relative z-10">
            {/* Tech Tags */}
            <div className="flex flex-wrap gap-4 mb-10 justify-center md:justify-start">
              {['EJS', 'Express.js', 'Node.js', 'MongoDB'].map(tech => (
                <span 
                  key={tech} 
                  className="px-6 py-2 bg-white/5 border border-white/5 text-text-muted group-hover:text-white group-hover:border-primary/40 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-10 text-center md:text-left tracking-tighter leading-[0.9]">
              Custom E-Commerce <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Ecosystem.</span>
            </h3>
            
            {/* Description */}
            <p className="text-lg md:text-2xl text-text-muted mb-16 text-center md:text-left max-w-4xl mx-auto md:mx-0 leading-relaxed font-light">
              Architected a full-cycle e-commerce platform for a boutique label. 
              The solution features custom inventory systems, secure Auth flows, and a 
              <span className="text-white font-medium"> zero-latency checkout experience</span>.
            </p>

            {/* Key Features Grid */}
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-16">
              {[
                { icon: <FiUsers />, title: "Team Collaboration", desc: "Orchestrated complex feature branches and managed code reviews via high-precision Git workflows." },
                { icon: <FiServer />, title: "Data Integrity", desc: "Designed schema-first MongoDB architectures ensuring ACID compliance and maximum read efficiency." },
                { icon: <FiCode />, title: "High-End UX", desc: "Rendered logic-heavy dynamic views using custom EJS engines optimized for SEO and core web vitals." },
                { icon: <FiExternalLink />, title: "Extended Lifecycle", desc: "Integrated a second development phase for client-specific optimizations and edge-case hardening." }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left group/feature">
                  <div className="p-5 glass-material rounded-2xl border border-white/5 group-hover/feature:bg-primary group-hover/feature:text-white transition-all duration-500 shrink-0 text-primary">
                    {React.cloneElement(feature.icon, { size: 24 })}
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-white mb-3 tracking-tight uppercase tracking-widest">{feature.title}</h4>
                    <p className="text-text-muted text-base max-w-sm mx-auto md:mx-0 leading-relaxed font-light">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Final Reflection Box */}
            <div className="glass-material p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group/box">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] pointer-events-none group-hover/box:bg-primary/20 transition-colors" />
              
              <h4 className="font-black text-white mb-8 text-2xl uppercase tracking-[0.2em]">Engineering Reflections</h4>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "Managed high-stakes stakeholder expectations with direct client reporting.",
                  "Engineered complex full-stack logic while maintaining perfect 60fps UI performance.",
                  "Mastered collaborative version control in a high-velocity environment.",
                  "Developed a deep intuition for scalable, maintainable project architecture."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="text-primary font-black mt-1">/</span>
                    <span className="text-base text-text-muted leading-relaxed font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProject;