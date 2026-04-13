import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiInstagram, FiGithub, FiMail, FiLinkedin } from 'react-icons/fi';
import { Toaster, toast } from 'react-hot-toast';
import emailjs from '@emailjs/browser';
import SectionHeading from '../ui/SectionHeading';
import SlideAnimation from '../ui/SlideAnimation';
import FlipCard from '../ui/FlipCard';
import Magnetic from '../ui/Magnetic';

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    const form = formRef.current;
    const name = form.user_name.value.trim();
    const email = form.user_email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all fields before sending.", {
        style: { color: "white", background: "#1a001a", border: "1px solid rgba(217,70,239,0.3)" },
      });
      return;
    }
    
    setLoading(true);

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_x9uyh7p";
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_3wqsvee";
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "QICAWtX8sRl_4ELgf";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        toast.success('Message sent successfully!', {
          style: { color: "#D946EF", background: "#0a0010", border: "1px solid rgba(217,70,239,0.3)" },
        });
        e.target.reset();
      })
      .catch(() => {
        toast.error('Failed to send message.', {
           style: { color: "#EF4444", background: "#0a0010", border: "1px solid rgba(239,68,68,0.3)" },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="relative w-full min-h-screen bg-surface pt-32 pb-20 overflow-hidden">
      <Toaster position="top-right" />
      
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-accent/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <SectionHeading
          title="Let's Connect"
          subtitle="Have a project in mind? Let's build something uncompromising."
        />

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start justify-between">
          <div className="flex flex-col gap-12 max-w-lg w-full">
            <SlideAnimation direction="left" delay={0.2}>
              <div className="flex flex-col">
                <span className="text-accent font-bold tracking-[0.4em] uppercase text-xs mb-6 opacity-70">Contact Details</span>
                <h2 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter">
                  Start a <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Conversation.</span>
                </h2>
              </div>
            </SlideAnimation>

            <SlideAnimation direction="left" delay={0.3}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  { icon: FiInstagram, label: "Instagram", link: "https://instagram.com/code_withreez", color: "hover:text-[#E4405F]" },
                  { icon: FiGithub, label: "GitHub", link: "https://github.com/areeza-arshad", color: "hover:text-white" },
                  { icon: FiLinkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/areeza-arshad-54b2a5355", color: "hover:text-[#0A66C2]" },
                  { icon: FiMail, label: "Email", link: "https://mail.google.com/mail/?view=cm&fs=1&to=arshadareeza310@gmail.com", color: "hover:text-primary" }
                ].map((social, idx) => (
                  <Magnetic key={idx} strength={0.2}>
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-5 p-5 glass-material rounded-2xl border border-white/5 hover:border-primary/30 transition-all group ${social.color}`}
                    >
                      <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
                        <social.icon className="text-2xl" />
                      </div>
                      <span className="text-[10px] font-black tracking-[0.2em] uppercase">{social.label}</span>
                    </motion.a>
                  </Magnetic>
                ))}
              </div>
            </SlideAnimation>

            <div className="hidden lg:block mt-8">
               <SlideAnimation direction="left" delay={0.4}>
                 <FlipCard />
               </SlideAnimation>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-full lg:w-[50%] glass-material-elevated rounded-[3rem] shadow-22xl p-8 md:p-14 border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />

            <h3 className="text-3xl font-black text-white mb-10 tracking-tight uppercase tracking-widest">Transmit Message</h3>

            <form ref={formRef} onSubmit={sendEmail} className="space-y-8 relative z-10">
              <div className="grid gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary tracking-[0.3em] uppercase ml-1">Your Name</label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    className="w-full px-8 py-6 bg-white/5 border border-white/5 rounded-2xl outline-none transition-all text-white placeholder:text-white/10 focus:border-primary/40 focus:bg-white/10"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary tracking-[0.3em] uppercase ml-1">Your Email</label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    className="w-full px-8 py-6 bg-white/5 border border-white/5 rounded-2xl outline-none transition-all text-white placeholder:text-white/10 focus:border-primary/40 focus:bg-white/10"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-primary tracking-[0.3em] uppercase ml-1">Your Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  className="w-full px-8 py-6 bg-white/5 border border-white/5 rounded-2xl outline-none transition-all text-white resize-none placeholder:text-white/10 focus:border-primary/40 focus:bg-white/10"
                  placeholder="What's the mission?"
                />
              </div>

              <div className="pt-4">
                <Magnetic strength={0.1}>
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-6 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-4 ${
                      loading ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    ) : (
                      <FiSend size={18} />
                    )}
                    {loading ? 'Transmitting...' : 'Send Message'}
                  </motion.button>
                </Magnetic>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;