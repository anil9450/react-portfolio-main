"use client";
import { PROJECTS } from "@/constants";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Project() {
  return <section id="projects" className="section-wrap"><p className="eyebrow">Selected work</p><h2 className="section-title">Projects</h2>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{PROJECTS.map((project, index) => <motion.article key={project.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4, delay: (index % 3) * .06 }} className="surface overflow-hidden transition hover:-translate-y-1 hover:border-white/20">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900"><Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 hover:scale-[1.03]" /></div>
      <div className="p-5"><h3 className="text-lg font-semibold">{project.title}</h3><p className="mt-3 line-clamp-4 text-sm leading-6 text-zinc-400">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.technologies.slice(0, 4).map((tech) => <span key={tech} className="text-xs text-[#c5f467]">{tech}</span>)}</div></div>
    </motion.article>)}</div>
  </section>;
}
