"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Microscope, Brain, Globe, Users, Award } from "lucide-react";

const highlights = [
  {
    icon: Target,
    title: "Clinical Research",
    desc: "50+ ICU patients enrolled across FDA-regulated trials (EMERGE, PANDORA) with GCP/ICH E6(R2) compliance",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Microscope,
    title: "Molecular Biology",
    desc: "Western blot, RT-qPCR, IHC, ELISA, HPLC, BSL-2 cell culture, DNA/RNA extraction across 20+ hrs/wk",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Brain,
    title: "Computational",
    desc: "Python, R, React, AlphaFold protein prediction, molecular docking, survival analysis (Kaplan-Meier)",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Globe,
    title: "Regulatory",
    desc: "REDCap, Epic EMR, IRB protocols, FDA audit preparedness, HIPAA, cGMP batch records, GDP",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Users,
    title: "Leadership",
    desc: "Trained 25+ clinical staff, TA for Cell Biology, President of FASCO, VP of BSA, published author",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Award,
    title: "Published",
    desc: "Peer-reviewed publication in Annals of the American Thoracic Society (PMID: 40758474)",
    color: "from-indigo-500 to-blue-500",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-medium text-cyan-400 uppercase tracking-wider mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Bridging <span className="gradient-text">Bench, Bedside,</span> & <span className="gradient-text">Code</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            I am a first-generation student pursuing a BS in Medical & Molecular Biology (GPA 3.6/4.0) 
            with a minor in Chemistry at MCPHS. My journey spans FDA-regulated clinical trials at BIDMC, 
            genetics research at Boston Children&apos;s Hospital, and computational drug design projects 
            that integrate structural biology with modern web technologies.
          </p>
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card-hover p-6 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
