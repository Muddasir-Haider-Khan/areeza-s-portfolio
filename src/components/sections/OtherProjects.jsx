import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiArrowRight, FiBox, FiCompass, FiCpu, FiLayers } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import Magnetic from '../ui/Magnetic';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10 }}
      className="group relative flex flex-col justify-between glass-material rounded-[2.5rem] p-10 border border-white/5 hover:border-primary/30 transition-all duration-700 overflow-hidden h-full"
    >
      {/* Background Accent Blur */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] group-hover:bg-primary/20 transition-all duration-1000" />

      {/* Header Area */}
      <div className="relative z-10 w-full mb-10">
        <div className="flex justify-between items-center mb-8">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
            {project.icon || <FiBox size={24} />}
          </div>
          <span className="text-[10px] font-black text-white/20 tracking-[0.4em] uppercase">
            {index + 1}
          </span>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-primary transition-colors tracking-tighter uppercase leading-none">
            {project.title}
          </h3>
          <p className="text-text-muted leading-relaxed font-bold text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
            {project.description}
          </p>
        </div>
      </div>

      {/* Tech & Links Area */}
      <div className="relative z-10 w-full mt-auto">
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 bg-white/5 text-text-muted rounded-xl text-[9px] font-black tracking-widest uppercase border border-white/5 group-hover:border-primary/20 transition-all"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <Magnetic strength={0.2}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center glass-material-elevated text-white hover:text-primary rounded-2xl transition-all border border-white/10 hover:border-primary/40 shadow-xl"
              aria-label="GitHub Repository"
            >
              <FiGithub size={20} />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-3 glass-material-elevated px-6 text-[10px] font-black text-white group-hover:text-primary rounded-2xl transition-all border border-white/10 hover:border-primary/40 shadow-xl uppercase tracking-[0.2em]"
              aria-label="Live Demo"
            >
              View Project <FiArrowRight size={16} className="group-hover:-rotate-45 transition-transform" />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Subtle Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-50" />
    </motion.div>
  );
};

const OtherProjects = () => {
  const projects = [
    {
      title: "Jewelry Store",
      description: "E-commerce refinements and backend optimizations for a handcrafted jewelry label.",
      tech: ["React", "Express", "Node.js"],
      icon: <FiCompass size={24} />,
      github: "https://github.com/areeza-arshad/project1",
      live: "https://project1.vercel.app"
    },
    {
      title: "Apparel Platform",
      description: "A high-fidelity clothing brand showcase with fluid imagery and transition logic.",
      tech: ["React", "Express", "Tailwind"],
      icon: <FiLayers size={24} />,
      github: "https://github.com/areeza-arshad/project2",
      live: "https://project2.vercel.app"
    },
    {
      title: "Resume Builder",
      description: "Professional PDF generation engine with real-time responsive template preview.",
      tech: ["React", "Tailwind", "PDFkit"],
      icon: <FiCpu size={24} />,
      github: "https://github.com/areeza-arshad/project3",
      live: "https://project3.vercel.app"
    },
    {
      title: "Experiment Lab",
      description: "Sandbox for bleeding-edge WebGL environments and physics-based UI components.",
      tech: ["Three.js", "GSAP", "React"],
      icon: <FiBox size={24} />,
      github: "#",
      live: "#"
    }
  ];

  return (
    <section className="section-padding bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <SectionHeading
          title="Archive"
          subtitle="A collection of structured technical implementations and collaborative architectures."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherProjects;