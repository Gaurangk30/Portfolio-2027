import Link from "next/link";
import { nav, site } from "@/content/site";

export default function Outro() {
  return (
    <footer className="dots border-t border-bone/10 px-6 pb-20 pt-32 text-center">
      <Link href="/contact/" className="group inline-block">
        <span className="block font-dot text-[clamp(5rem,22vw,18rem)] font-black leading-none transition-colors group-hover:text-rec">CUT.</span>
        <span className="font-serif text-3xl italic md:text-5xl">Now let’s make yours →</span>
      </Link>
      <nav aria-label="Footer" className="mt-20 flex flex-wrap justify-center gap-6 text-sm text-ash">
        {nav.map((n) => <Link key={n.href} href={n.href} className="hover:text-bone">{n.label}</Link>)}
      </nav>
      <p className="mt-6 text-sm text-ash">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
