"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ChevronRight, Sparkles, Atom, Brain, Dna, FlaskConical, BarChart3 } from "lucide-react";

const projects = [
  {
    title: "EGFR PROTAC Navigator",
    subtitle: "Computational Drug Discovery Platform",
    description: "A React + Vite web application that integrates RDKit.js and 3Dmol.js for interactive molecular exploration, Alphafold-based protein prediction, and custom Python pipeline for conformer generation and optimization. Designed for modular molecular visualization with scientific narrative integration.",
    tags: ["React", "Vite", "TypeScript", "RDKit.js", "3Dmol.js", "Python", "Biopython", "RDKit"],
    icon: Atom,
    color: "from-cyan-500 to-teal-500",
    link: "https://github.com/Dmallick01/egfr-protac-navigator",
    featured: true,
    metrics: ["AlphaFold Protein Prep", "ETKDG Conformer Gen", "MMFF94 Optimization", "Interactive 3D Docking"],
  },
  {
    title: "AI LLM Evaluation Framework",
    subtitle: "Academic Benchmarking Study",
    description: "Designed original prompt-set framework spanning biology, pharmacology, and physiology to benchmark 5 major AI LLMs (ChatGPT, Claude, Gemini, Grok, DeepSeek). Identified recurring failure modes including fabricated citations and oversimplified clinical responses.",
    tags: ["Research Design", "Prompt Engineering", "Statistical Analysis", "Academic Writing"],
    icon: Brain,
    color: "from-violet-500 to-purple-500",
    link: "#",
    featured: false,
    metrics: ["5 LLMs Benchmarked", "3 Disciplines", "Failure Mode Analysis", "Reproducible Docs"],
  },
  {
    title: "Cardiac Fibroblast Research",
    subtitle: "Boston Children's Hospital — Walsh Lab",
    description: "Independent Western blot and RT-qPCR (∆∆Ct) workflow for COL1A1/COL3A1 expression in cardiac fibroblasts. Full IHC workflow (FFPE + cryostat) on murine heart tissue. Designed PCR primers, ran ELISA and HPLC for protein quantification.",
    tags: ["Western Blot", "RT-qPCR", "IHC", "Cell Culture", "ELISA", "HPLC"],
    icon: Dna,
    color: "from-emerald-500 to-green-500",
    link: "#",
    featured: false,
    metrics: ["COL1A1/COL3A1 Expression", "FFPE + Cryostat IHC", "HEK293 Culture", "PBSC Isolation"],
  },
  {
    title: "ICU Clinical Trial Data",
    subtitle: "BIDMC — EMERGE & PANDORA Trials",
    description: "Enrolled 50+ ICU patients across FDA-regulated trials. Administered MoCA assessments twice daily for 12 months. Owned REDCap/Epic data integrity, authored response memos to sponsor monitor findings, and performed causal DAG modeling for peer-reviewed publication.",
    tags: ["REDCap", "Epic EMR", "GCP", "Clinical Trials", "R", "Statistical Analysis"],
    icon: FlaskConical,
    color: "from-pink-500 to-rose-500",
    link: "#",
    featured: false,
    metrics: ["50+ Patients Enrolled", "12-Month Data Collection", "MoCA Assessments", "Published ATS"],
  },
  {
    title: "Survival Analysis Dashboard",
    subtitle: "Kaplan-Meier & Cohort Analysis",
    description: "Built R-based survival analysis pipeline with Kaplan-Meier curves and cohort stratification for clinical research data. Integrated with cBioPortal for genomic correlation and performed power analysis for study design optimization.",
    tags: ["R", "Survival Analysis", "Kaplan-Meier", "cBioPortal", "Power Analysis"],
    icon: BarChart3,
    color: "from-amber-500 to-orange-500",
    link: "#",
    featured: false,
    metrics: ["KM Curves", "Cohort Stratification", "Genomic Correlation", "Power Analysis"],
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full text-xs font-medium text-violet-400 uppercase tracking-wider mb-4">
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Projects & <span className="gradient-text">Research</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From computational drug discovery to clinical trials — each project represents a bridge between science and technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`glass-card-hover group relative overflow-hidden ${
                project.featured ? "lg:col-span-2" : ""
              }`}
            >
              {/* Glow effect */}
              <div className={`absolute -inset-px bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl`} />

              <div className="relative p-6 sm:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center flex-shrink-0`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-medium text-cyan-400">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-sm font-medium text-slate-500 mb-4">{project.subtitle}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>

                {/* Metrics */}
                <div className={`grid grid-cols-2 gap-3 mb-6 ${project.featured ? "sm:grid-cols-4" : ""}`}>
                  {project.metrics.map((metric) => (
                    <div key={metric} className="bg-white/5 rounded-lg px-3 py-2 text-center">
                      <p className="text-xs font-medium text-slate-300">{metric}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-400 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group/link"
                >
                  {project.link === "#" ? "Learn More" : "View on GitHub"}
                  <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
