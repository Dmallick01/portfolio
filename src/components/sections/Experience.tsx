"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Undergraduate Research Assistant — AI & LLM Evaluation",
    org: "Massachusetts College of Pharmacy and Health Sciences (MCPHS)",
    location: "Boston, MA",
    period: "2025",
    description: [
      "Designed original prompt-set framework spanning biology, pharmacology, physiology to benchmark 5 AI LLMs (ChatGPT, Claude, Gemini, Grok, DeepSeek)",
      "Identified recurring AI failure modes — fabricated citations, oversimplified clinical responses",
      "Maintained structured, version-tracked documentation keeping analysis reproducible and auditable",
    ],
  },
  {
    role: "Undergraduate Research Intern — Choudhury Lab & Walsh Lab",
    org: "Boston Children's Hospital, Division of Genetics & Genomics",
    location: "Boston, MA",
    period: "Jun 2024 – Feb 2025",
    description: [
      "Independently ran full Western blot and RT-qPCR (∆∆Ct) workflow for COL1A1/COL3A1 expression in cardiac fibroblasts",
      "Full IHC workflow (FFPE + cryostat) on murine heart tissue mapping collagen deposition",
      "Maintained HEK293 and primary cardiac fibroblast cultures under BSL-2 across dozens of passages",
      "Designed PCR primers (Primer3/BLAST), ran ELISA and HPLC for protein quantification",
      "Isolated PBSCs via Ficoll density-gradient for microglial-lineage differentiation",
    ],
  },
  {
    role: "Clinical Research Intern — Dept. of Anesthesia & Critical Care",
    org: "Beth Israel Deaconess Medical Center (BIDMC)",
    location: "Boston, MA",
    period: "Aug 2023 – Jul 2024",
    description: [
      "Enrolled, screened, and consented 50+ ICU patients across EMERGE (NCT06029244) and PANDORA trials",
      "Administered MoCA assessments twice daily for 12 months with uninterrupted data collection",
      "Trained ~25 RNs and PCTs across 4 ICU units on EyeControl AI eye-tracking device",
      "Owned REDCap/Epic data integrity, maintained audit-ready source docs and CRFs",
      "Authored response memos to sponsor monitor findings and reconciled source vs CRF audit trails",
      "Performed causal DAG modeling and R power analysis for peer-reviewed ATS publication (PMID: 40758474)",
    ],
  },
  {
    role: "Teaching Assistant — BIO.150L Cell Biology Lab",
    org: "MCPHS",
    location: "Boston, MA",
    period: "Sep 2023 – May 2024",
    description: [
      "Guided undergraduate students through experimental protocols, result interpretation, and biosafety",
    ],
  },
  {
    role: "Intern-Ready Track Fellow — LEAS Lab",
    org: "LabCentral, Kendall Square",
    location: "Cambridge, MA",
    period: "2023",
    description: [
      "Applied cGMP documentation: batch records, deviation logging, GDP, QC release criteria",
      "Completed 80 structured training hours including aseptic technique and nucleic acid purification",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400 uppercase tracking-wider mb-4">
            Professional Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Where I&apos;ve <span className="gradient-text">Made Impact</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-emerald-500/50 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative pl-12 sm:pl-20 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-2 sm:left-6 top-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 border-4 border-background" />

              <div className="glass-card-hover p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.org}</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 text-sm">
                    <span className="flex items-center gap-1.5 text-cyan-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((item, j) => (
                    <li key={j} className="text-slate-400 text-sm leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
