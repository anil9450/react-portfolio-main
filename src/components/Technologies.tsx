const skills = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "Tailwind CSS", "HTML & CSS", "Bootstrap", "Django"];

export default function Technologies() {
  return <section className="section-wrap"><p className="eyebrow">Tools of the trade</p><h2 className="section-title">Technologies</h2><div className="flex flex-wrap gap-3">{skills.map((skill) => <span key={skill} className="surface px-5 py-3 text-sm text-zinc-300 transition hover:border-[#c5f467]/50 hover:text-[#c5f467]">{skill}</span>)}</div></section>;
}
