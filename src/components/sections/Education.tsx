"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Microscope, FlaskConical, HeartPulse } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science in Medical & Molecular Biology",
    minor: "Minor in Chemistry",
    school: "Massachusetts College of Pharmacy and Health Sciences (MCPHS)",
    location: "Boston, MA",
    period: "2022 – 2026",
    gpa: "3.6 / 4.0",
    highlights: [
      "President of Future American Society of Clinical Oncology (FASCO)",
      "Vice President of Bangladeshi Student Association (BSA)",
      "TA for Cell Biology Lab (BIO.150L)",
      "AI & LLM Evaluation Research",
    ],
  },
];

const certifications = [
  {
    title: "Good Clinical Practice (GCP) – FDA",
    icon: Award,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "HIPAA Compliance",
    icon: BookOpen,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Basic Life Support (BLS)",
    icon: HeartPulse,
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "BSL-2 Biosafety",
    icon: Microscope,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "cGMP Batch Records",
    icon: FlaskConical,
    color: "from-amber-500 to-orange-500",
  },
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-medium text-amber-400 uppercase tracking-wider mb-4">
            Education & Certifications
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card-hover p-8 mb-8"
        >
          {education.map((edu) => (
            <div key={edu.degree}>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-emerald-400 font-medium">{edu.minor}</p>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{edu.school}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1 text-sm">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                    <Award className="w-3.5 h-3.5" />
                    GPA {edu.gpa}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {edu.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2 bg-white/5 rounded-lg px-4 py-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Certifications */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="glass-card-hover p-4 text-center group"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${cert.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <cert.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-medium text-slate-300">{cert.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
