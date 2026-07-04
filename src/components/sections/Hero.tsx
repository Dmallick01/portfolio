"use client";

import { motion } from "framer-motion";
import { Download, MapPin, Mail, Phone, Linkedin, Github, ChevronDown, Dna } from "lucide-react";
import Link from "next/link";
import TypeWriter from "../ui/TypeWriter";

const socialLinks = [
  { icon: Github, href: "https://github.com/Dmallick01", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/dibakarmallick", label: "LinkedIn" },
  { icon: Mail, href: "mailto:mallick.dibakar247@gmail.com", label: "Email" },
];

const typingTexts = [
  "Computational Biologist",
  "Clinical Researcher",
  "Molecular Biologist",
  "Full-Stack Developer",
  "Drug Design Enthusiast",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-400 backdrop-blur-sm">
            <Dna className="w-4 h-4 text-cyan-400" />
            BS Medical & Molecular Biology — MCPHS University
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tight"
        >
          <span className="gradient-text">Dibakar</span>
          <br />
          <span className="text-white">Mallick</span>
        </motion.h1>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6"
        >
          <div className="h-8 flex items-center justify-center">
            <span className="text-xl sm:text-2xl font-light text-slate-400">
              I am a{" "}
              <span className="gradient-text-purple font-semibold">
                <TypeWriter texts={typingTexts} />
              </span>
            </span>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-8 leading-relaxed"
        >
          Medical & Molecular Biology graduate with hands-on experience spanning{" "}
          <span className="text-cyan-400 font-medium">FDA-regulated clinical trial operations</span>,{" "}
          <span className="text-emerald-400 font-medium">molecular biology bench research</span>, and{" "}
          <span className="text-violet-400 font-medium">cGMP-aligned industry training</span>.
          Trusted to manage regulatory documentation, enroll and monitor 50+ ICU patients across active studies,
          and independently run Western blot, RT-qPCR, IHC, and cell culture workflows.
        </motion.p>

        {/* Location & Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8 text-sm text-slate-500"
        >
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            Boston, MA
          </span>
          <span className="text-slate-700">|</span>
          <a
            href="mailto:dmallick@student.mcphs.edu"
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
            dmallick@student.mcphs.edu
          </a>
          <span className="text-slate-700">|</span>
          <a
            href="tel:+18573995287"
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Phone className="w-4 h-4" />
            +1 (857) 399-5287
          </a>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="/Dibakar_Mallick_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-teal-400 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 text-white font-semibold rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            Get In Touch
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center gap-3"
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card-hover text-slate-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-slate-600"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
