"use client";
import { EXPERIENCES } from "@/constants";
import { motion } from "framer-motion";

export default function Experience() {
  return <section id="experience" className="section-wrap"><p className="eyebrow">Career path</p><h2 className="section-title">Experience</h2>
    <div className="space-y-4">{EXPERIENCES.map((item, i) => <motion.article key={`${item.company}-${item.year}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4, delay: i * .06 }} className="surface grid gap-4 p-6 md:grid-cols-[190px_1fr] md:p-8">
      <p className="text-sm font-medium text-[#c5f467]">{item.year}</p><div><h3 className="text-xl font-semibold">{item.role}</h3><p className="mt-1 text-sm text-zinc-400">{item.company}</p><p className="mt-4 whitespace-pre-line leading-7 text-zinc-400">{item.description}</p><div className="mt-4 flex flex-wrap gap-2">{item.technologies.slice(0, 6).map((tech) => <span key={tech} className="rounded-full bg-white/[.06] px-3 py-1 text-xs text-zinc-300">{tech}</span>)}</div></div>
    </motion.article>)}</div>
  </section>;
}
