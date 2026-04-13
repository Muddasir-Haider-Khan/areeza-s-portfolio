import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiDatabase, FiLayout, FiTool, 
  FiGitBranch, FiTerminal,
  FiCheckCircle
} from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';

const SkillCard = ({ cat, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -8 }}
    className="group relative flex flex-col justify-between glass-material rounded-[2.5rem] p-10 border border-white/5 hover:border-primary/40 transition-all duration-700 h-full"
  >
    <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] group-hover:bg-primary/20 transition-all duration-1000 pointer-events-none" />

    <div className="relative z-10 w-full mb-10">
      <div className="flex justify-between items-center mb-8">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
          {cat.icon}
        </div>
        <div className="flex gap-1.5 opacity-30 group-hover:opacity-100 transition-opacity">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-black text-white group-hover:text-primary transition-colors tracking-tighter uppercase leading-none">
          {cat.title}
        </h3>
        <p className="text-text-muted leading-relaxed font-bold text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity italic">
          {cat.description}
        </p>
      </div>
    </div>

    <div className="relative z-10 w-full mt-auto">
      <div className="flex flex-wrap gap-2">
        {cat.skills.map((skill) => (
          <span 
            key={skill} 
            className="text-[9px] font-black text-text-muted bg-white/5 px-4 py-1.5 rounded-xl border border-white/5 hover:border-primary/40 hover:text-white transition-all uppercase tracking-widest"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Skills = () => {
  const categories = [
    {
      title: 'Frontend Arch',
      description: 'Scalable, performant React ecosystems.',
      icon: <FiLayout size={24} />,
      skills: ['React.js', 'Tailwind', 'JavaScript', 'Framer Motion']
    },
    {
      title: 'Backend logic',
      description: 'Robust server-side logic and API design.',
      icon: <FiTerminal size={24} />,
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT']
    },
    {
      title: 'Database',
      description: 'Reliable data persistence and modeling.',
      icon: <FiDatabase size={24} />,
      skills: ['MongoDB', 'Firebase', 'Mongoose', 'Prisma']
    },
    {
      title: 'Tooling',
      description: 'Streamlined development and deployment.',
      icon: <FiTool size={24} />,
      skills: ['Git', 'Vercel', 'Postman', 'NPM', 'Docker']
    },
    {
      title: 'Architecture',
      description: 'Methodical design patterns and scalability.',
      icon: <FiGitBranch size={24} />,
      skills: ['SOLID', 'OOP', 'CI/CD', 'Testing']
    },
    {
      title: 'Execution',
      description: 'Systematic approach to delivery.',
      icon: <FiCheckCircle size={24} />,
      skills: ['Agile', 'DevOps', 'Optimization', 'Hardening']
    }
  ];

  return (
    <section id="skills" className="section-padding bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <SectionHeading
          title="Capabilities"
          subtitle="Engineering precision across the modern software stack."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <SkillCard key={cat.title} cat={cat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;