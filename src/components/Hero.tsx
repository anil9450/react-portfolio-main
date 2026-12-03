"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowDown, FaGithub } from "react-icons/fa";
import profilePicture from "../assets/anil-kushwaha-portrait.png";

export default function Hero() {
  return (
    <section id="home" className="grid min-h-[680px] items-center gap-12 py-20 md:grid-cols-[1.2fr_.8fr] md:py-28">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
        <p className="eyebrow mb-6">Web developer</p>
        <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-.06em] sm:text-7xl">Building digital experiences that <span className="text-[#c5f467]">work beautifully.</span></h1>
        <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">I&apos;m Anil Kumar Singh Kushwaha, a web developer with 3.9 years of experience creating responsive products, useful interfaces, and dependable web applications.</p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#projects" className="rounded-full bg-[#c5f467] px-6 py-3 text-sm font-semibold text-[#10130b] transition hover:bg-[#d8ff91]">Explore my work <FaArrowDown className="ml-2 inline" size={12} /></a>
          <a href="https://github.com/anil9450" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-zinc-300 transition hover:border-white/40 hover:text-white"><FaGithub /> GitHub</a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .12 }} className="relative mx-auto w-full max-w-[390px]">
        <div className="absolute -inset-3 rounded-[2rem] border border-[#c5f467]/25" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/10 bg-zinc-900">
          <Image src={profilePicture} alt="Anil Kumar Singh Kushwaha" fill priority sizes="(max-width: 768px) 80vw, 390px" className="object-cover object-center" />
        </div>
      </motion.div>
    </section>
  );
}
