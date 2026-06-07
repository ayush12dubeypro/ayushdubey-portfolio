"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Download } from "lucide-react";

const ACHIEVEMENT_URL = "/Ayush_Dubey_Achievement.pdf";

export default function Achievements() {
  const achievementSlides = [0, 1, 2];

  return (
    <section id="achievements" className="section-shell border-t border-white/10">
      <div className="section-inner">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <p className="eyebrow mb-5">Recognition · Achievement</p>
            <h2 className="section-title">Achievement in motion.</h2>
            <p className="mt-7 max-w-xl text-sm leading-7 text-white/50 md:text-base">
              Your achievement document now appears as the hero of the
              section: a floating slide that loops across the stage with a
              polished portfolio feel.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={ACHIEVEMENT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-orange-300 px-5 py-3 text-sm font-medium text-[#07111b] transition-transform hover:-translate-y-0.5"
              >
                Open achievement
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={ACHIEVEMENT_URL}
                download
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
              >
                Download PDF
                <Download className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="achievement-stage lg:col-span-7"
          >
            <div className="achievement-track" aria-label="Looping achievement slides">
              {[...achievementSlides, ...achievementSlides].map((slide, index) => (
                <article key={`${slide}-${index}`} className="achievement-slide">
                  <div className="achievement-slide-top">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                        Verified achievement
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
                        Certificate Showcase
                      </h3>
                    </div>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-300 text-[#07111b]">
                      <Award className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="achievement-document">
                    <object
                      data={`${ACHIEVEMENT_URL}#toolbar=0&navpanes=0&scrollbar=0`}
                      type="application/pdf"
                      className="h-full w-full bg-white"
                      aria-label="Ayush Dubey achievement PDF preview"
                    >
                      <div className="grid h-full place-items-center bg-white p-8 text-center text-[#07111b]">
                        <div>
                          <Award className="mx-auto mb-4 h-10 w-10" />
                          <p className="text-lg font-semibold">
                            Achievement preview
                          </p>
                          <p className="mt-2 text-sm text-black/60">
                            Open the PDF from the button on the left.
                          </p>
                        </div>
                      </div>
                    </object>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                      Slide 0{slide + 1}
                    </span>
                    <a
                      href={ACHIEVEMENT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-orange-300 hover:text-white"
                    >
                      View PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
