import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  ["About", "#about"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 -mx-4 flex items-center justify-between border-b border-white/10 bg-[#090b10]/85 px-4 py-4 backdrop-blur-xl sm:mx-0 sm:px-0" aria-label="Main navigation">
      <Link href="#home" className="text-sm font-semibold tracking-wide">AK<span className="text-[#c5f467]">.</span></Link>
      <div className="flex items-center gap-4 sm:gap-7">
        <div className="hidden items-center gap-6 text-sm text-zinc-400 sm:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="transition hover:text-white">{label}</Link>)}
        </div>
        <a href="https://www.linkedin.com/in/anil-kumar-singh-kushwaha-53b967104/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-zinc-400 transition hover:text-[#c5f467]"><FaLinkedin size={18} /></a>
        <a href="https://github.com/anil9450" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-zinc-400 transition hover:text-[#c5f467]"><FaGithub size={19} /></a>
        <a href="mailto:kanil9128@gmail.com" className="rounded-full border border-[#c5f467]/50 px-4 py-2 text-xs font-semibold text-[#c5f467] transition hover:bg-[#c5f467] hover:text-[#10130b]">Let&apos;s talk</a>
      </div>
    </nav>
  );
}
