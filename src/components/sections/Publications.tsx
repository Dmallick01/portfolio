"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, ExternalLink, BookOpen, Quote } from "lucide-react";

const publications = [
  {
    title: "Associations of Brain MRI Findings, Delirium, and Long-Term Cognitive Outcomes in Mechanically Ventilated ICU Patients",
    journal: "Annals of the American Thoracic Society",
    authors: "Mallick D, et al.",
    year: "2024",
    pmid: "40758474",
    description: "Peer-reviewed clinical research publication analyzing associations between brain MRI findings, delirium episodes, and long-term cognitive outcomes in mechanically ventilated ICU patients. Performed causal DAG modeling and R power analysis.",
    tags: ["Clinical Research", "MRI", "Delirium", "Cognitive Outcomes", "ICU", "R"],
  },
];

export default function Publications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="publications" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400 uppercase tracking-wider mb-4">
            Publications
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Peer-Reviewed <span className="gradient-text">Research</span>
          </h2>
        </motion.div>

        {publications.map((pub, i) => (
          <motion.div
            key={pub.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="glass-card-hover p-8 group"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {pub.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    {pub.journal}
                  </span>
                  <span className="text-slate-600">|</span>
                  <span>{pub.authors}</span>
                  <span className="text-slate-600">|</span>
                  <span className="text-cyan-400 font-medium">{pub.year}</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/5 rounded-lg p-4 mb-4">
              <Quote className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <p className="text-slate-400 text-sm leading-relaxed">
                {pub.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {pub.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-400 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                View on PubMed
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
