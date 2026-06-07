"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Download,
  Mail,
} from "lucide-react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const skills = [
  {
    label: "Intelligence",
    value: "LLMs, RAG, NLP, deep learning, LangChain, LlamaIndex",
  },
  {
    label: "Engineering",
    value: "Python, Java, C++, JavaScript, SQL, FastAPI",
  },
  {
    label: "Data",
    value: "FAISS, ChromaDB, MongoDB, MySQL, Snowflake, Azure",
  },
];

const experience = [
  {
    company: "Zeex.ai",
    role: "Business Development Intern",
    duration: "6 months",
    detail:
      "Led strategic market research, developer-focused lead generation, and engineering-oriented client communication.",
  },
  {
    company: "Coding Arena",
    role: "Machine Learning Intern",
    duration: "2 months",
    detail:
      "Designed machine-learning curriculum, mentored engineering students, and built practical model integration setups.",
  },
  {
    company: "BEST Undertaking",
    role: "Engineering Intern",
    duration: "1.5 months",
    detail:
      "Studied power-distribution networks, SCADA tracking operations, and renewable hybrid systems.",
  },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.75 },
};

export default function Home() {
  return (
    <main>
      <ScrollyCanvas />

      <section id="about" className="section-shell">
        <div className="section-inner">
          <div className="grid gap-16 lg:grid-cols-12">
            <motion.div {...reveal} className="lg:col-span-7">
              <p className="eyebrow mb-5">About · Based in Mumbai</p>
              <h2 className="section-title max-w-3xl">
                Making advanced technology feel clear, useful, and human.
              </h2>
              <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-white/55">
                <p>
                  I&apos;m Ayush Dubey, an Artificial Intelligence and Data
                  Science engineer focused on building end-to-end intelligent
                  products.
                </p>
                <p>
                  My work moves from neural systems and retrieval pipelines to
                  the interface in front of them. I care equally about model
                  quality, software architecture, and the moment a person
                  actually uses the product.
                </p>
              </div>
              <a
                href="/Ayush_Dubey_Resume.pdf"
                download
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#07111b] transition-transform hover:-translate-y-0.5"
              >
                Download resume
                <Download className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              {...reveal}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="lg:col-span-5 lg:pt-10"
            >
              <p className="mb-7 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                Capabilities
              </p>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {skills.map((skill, index) => (
                  <div key={skill.label} className="grid grid-cols-[40px_1fr] gap-4 py-6">
                    <span className="font-mono text-xs text-orange-300">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-white">
                        {skill.label}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/45">
                        {skill.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Projects />

      <Achievements />

      <section id="experience" className="section-shell border-t border-white/10">
        <div className="section-inner">
          <motion.div {...reveal}>
            <p className="eyebrow mb-5">Journey · Learning by building</p>
            <h2 className="section-title">A technical path with range.</h2>
          </motion.div>

          <div className="mt-16 grid gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <BriefcaseBusiness className="h-4 w-4 text-orange-300" />
                <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-white/60">
                  Experience
                </h3>
              </div>
              <div className="divide-y divide-white/10 border-t border-white/10">
                {experience.map((item, index) => (
                  <motion.article
                    key={item.company}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="py-7"
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <p className="text-xs text-cyan-300/80">{item.company}</p>
                        <h4 className="mt-2 text-lg font-medium text-white">
                          {item.role}
                        </h4>
                      </div>
                      <span className="whitespace-nowrap font-mono text-[10px] uppercase text-white/30">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-white/45">
                      {item.detail}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-8 flex items-center gap-3">
                <BookOpen className="h-4 w-4 text-cyan-300" />
                <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-white/60">
                  Education
                </h3>
              </div>
              <div className="space-y-4">
                <article className="education-card">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange-300">
                    Bachelor of Technology
                  </span>
                  <h4 className="mt-4 text-2xl font-medium text-white">
                    Artificial Intelligence & Data Science
                  </h4>
                  <p className="mt-3 text-sm text-white/45">
                    Thakur College of Engineering, University of Mumbai
                  </p>
                </article>
                <article className="education-card">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    Diploma · 91.05%
                  </span>
                  <h4 className="mt-4 text-2xl font-medium text-white">
                    Electrical Engineering
                  </h4>
                  <p className="mt-3 text-sm text-white/45">
                    Veermata Jijabai Technological Institute, Mumbai
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(34,211,238,.12),transparent_32%),radial-gradient(circle_at_80%_50%,rgba(251,146,60,.12),transparent_32%)]" />
        <div className="section-inner relative py-28 text-center md:py-40">
          <motion.div {...reveal}>
            <p className="eyebrow mb-6 justify-center">Available for meaningful work</p>
            <h2 className="mx-auto max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.06em] text-white md:text-8xl">
              Let&apos;s build what&apos;s next.
            </h2>
            <a
              href="mailto:ayushaids@gmail.com"
              className="mx-auto mt-10 inline-flex items-center gap-3 rounded-full bg-orange-300 px-6 py-3.5 text-sm font-medium text-[#07111b] transition-transform hover:-translate-y-1"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs text-white/35 md:flex-row">
            <p>© {new Date().getFullYear()} Ayush Dubey</p>
            <div className="flex items-center gap-6">
              <a href="mailto:ayushaids@gmail.com" className="social-link">
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
              <a
                href="https://github.com/ayush12dubeypro"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <GithubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ayush-dubey-4360ab289"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
