import { ABOUT_TEXT } from "@/constants";

export default function About() {
  return <section id="about" className="section-wrap grid gap-10 md:grid-cols-[.7fr_1.3fr]">
    <div><p className="eyebrow">A little about me</p><h2 className="section-title">Thoughtful code.<br />Useful products.</h2></div>
    <div className="max-w-2xl"><p className="text-lg leading-8 text-zinc-300">{ABOUT_TEXT}</p><div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3"><div className="surface p-4"><p className="font-semibold">Frontend</p><p className="mt-1 text-sm text-zinc-500">Interfaces &amp; UX</p></div><div className="surface p-4"><p className="font-semibold">Full stack</p><p className="mt-1 text-sm text-zinc-500">MERN applications</p></div><div className="surface col-span-2 p-4 sm:col-span-1"><p className="font-semibold">Performance</p><p className="mt-1 text-sm text-zinc-500">Speed &amp; SEO</p></div></div></div>
  </section>;
}
