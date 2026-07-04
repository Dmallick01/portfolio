"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FlaskConical, Dna, Microscope, Shield, Brain, Code, BarChart3, Database, FileText, Zap, Heart, Pill, TestTube, Beaker, Lock, ClipboardCheck, HeartPulse, Microscope as MicroscopeIcon, Stethoscope, BarChart, Fingerprint, Activity
} from "lucide-react";

const skillCategories = [
  {
    title: "Clinical & Regulatory",
    icon: Shield,
    color: "from-cyan-500 to-blue-500",
    skills: [
      { name: "REDCap", level: 95, icon: Database },
      { name: "Epic EMR", level: 90, icon: FileText },
      { name: "GCP / ICH E6(R2)", level: 92, icon: ClipboardCheck },
      { name: "IRB Protocols", level: 88, icon: Shield },
      { name: "FDA Audit Prep", level: 85, icon: Lock },
      { name: "HIPAA", level: 90, icon: Lock },
    ],
  },
  {
    title: "Laboratory Techniques",
    icon: FlaskConical,
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "Western Blot", level: 90, icon: Dna },
      { name: "RT-qPCR", level: 88, icon: TestTube },
      { name: "IHC (FFPE + Cryo)", level: 85, icon: Microscope },
      { name: "ELISA", level: 87, icon: Beaker },
      { name: "HPLC", level: 80, icon: Activity },
      { name: "Cell Culture (BSL-2)", level: 92, icon: Heart },
      { name: "DNA/RNA Extraction", level: 90, icon: Fingerprint },
      { name: "Ficoll Density Gradient", level: 85, icon: BarChart },
    ],
  },
  {
    title: "Programming & Computational",
    icon: Code,
    color: "from-violet-500 to-purple-500",
    skills: [
      { name: "Python", level: 90, icon: Code },
      { name: "R (Statistical Analysis)", level: 85, icon: BarChart3 },
      { name: "React / TypeScript", level: 88, icon: Zap },
      { name: "RDKit (Molecular Design)", level: 82, icon: FlaskConical },
      { name: "AlphaFold", level: 80, icon: Brain },
      { name: "Molecular Docking", level: 78, icon: Atom },
      { name: "cBioPortal", level: 75, icon: Database },
      { name: "Survival Analysis (R)", level: 80, icon: BarChart3 },
    ],
  },
  {
    title: "Medical & Biology",
    icon: HeartPulse,
    color: "from-pink-500 to-rose-500",
    skills: [
      { name: "Clinical Trial Design", level: 90, icon: Stethoscope },
      { name: "Medical Imaging (MRI/CT)", level: 75, icon: MicroscopeIcon },
      { name: "Pharmacology", level: 85, icon: Pill },
      { name: "Genetics & Genomics", level: 88, icon: Dna },
      { name: "cGMP", level: 82, icon: Shield },
      { name: "Biosafety (BSL-2)", level: 90, icon: Shield },
    ],
  },
];

function Atom(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...props}>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(120 12 12)" />
    </svg>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 bg-pink-500/10 border border-pink-500/20 rounded-full text-xs font-medium text-pink-400 uppercase tracking-wider mb-4">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Tools & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit spanning clinical research, molecular biology, computational science, and modern web development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card-hover p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, j) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-xs text-slate-500 font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 0.8, delay: i * 0.15 + j * 0.05, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
