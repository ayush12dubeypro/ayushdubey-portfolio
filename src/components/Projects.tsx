"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Blocks, Bot, Network } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

const projects = [
  {
    number: "01",
    title: "Safari Travel Assistant",
    subtitle: "AI itinerary engine",
    description:
      "A context-aware travel assistant combining LLMs, retrieval, and route intelligence to turn open-ended prompts into practical itineraries.",
    tags: ["LangChain", "RAG", "FAISS", "Python"],
    metric: "93%",
    metricLabel: "faster response flow",
    icon: Bot,
    accent: "from-orange-400/20 to-transparent",
  },
  {
    number: "02",
    title: "Campus AI",
    subtitle: "Knowledge at student speed",
    description:
      "A low-latency campus assistant that searches institutional knowledge and answers questions about schedules, facilities, and student services.",
    tags: ["LLMs", "ChromaDB", "FastAPI", "NLP"],
    metric: "RAG",
    metricLabel: "grounded answers",
    icon: Network,
    accent: "from-cyan-400/20 to-transparent",
  },
  {
    number: "03",
    title: "Smart Grid System",
    subtitle: "Power made observable",
    description:
      "A smart-grid capstone exploring efficient power distribution through circuit design, load optimization, and SCADA monitoring simulations.",
    tags: ["SCADA", "Circuit Design", "Power Systems"],
    metric: "Live",
    metricLabel: "system monitoring",
    icon: Blocks,
    accent: "from-blue-500/20 to-transparent",
  },
];

export default function Projects() {
  return (
    <section id="work" className="section-shell border-t border-white/10">
      <div className="section-inner">
        <div className="mb-14 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow mb-5">Selected work · 2024—2026</p>
            <h2 className="section-title">Systems with a point of view.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/50 md:justify-self-end">
            Projects spanning applied AI, knowledge retrieval, and intelligent
            infrastructure. Built to solve real problems, then refined until
            the interaction feels simple.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className={`project-card group ${
                  index === 0 ? "lg:col-span-7" : "lg:col-span-5"
                } ${index === 2 ? "lg:col-start-6" : ""}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-white/35">
                      /{project.number}
                    </span>
                    <Icon className="h-5 w-5 text-white/55" />
                  </div>

                  <div className="mt-16">
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-orange-300/80">
                      {project.subtitle}
                    </p>
                    <h3 className="text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-10 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-end justify-between border-t border-white/10 pt-8">
                    <div>
                      <p className="text-2xl font-medium text-white">
                        {project.metric}
                      </p>
                      <p className="mt-1 text-xs text-white/35">
                        {project.metricLabel}
                      </p>
                    </div>
                    <a
                      href="https://github.com/ayush12dubeypro"
                      target="_blank"
                      rel="noreferrer"
                      className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/60 transition-all hover:border-orange-300/60 hover:bg-orange-300 hover:text-[#07111b]"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}

          <a
            href="https://github.com/ayush12dubeypro"
            target="_blank"
            rel="noreferrer"
            className="project-card group flex min-h-64 items-center justify-center lg:col-span-5"
          >
            <div className="text-center">
              <GithubIcon className="mx-auto h-6 w-6 text-white/50 transition-colors group-hover:text-cyan-300" />
              <p className="mt-5 text-lg font-medium text-white">
                More experiments on GitHub
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/35">
                Open repository archive
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
