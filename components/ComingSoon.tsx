import Link from "next/link";

export default function ComingSoon({ scene, title, line }: { scene: string; title: string; line: string }) {
  return (
    <section className="dots flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 font-dot font-bold uppercase tracking-[0.3em] text-rec">{scene} — {scene === "Take 404" ? "missing" : "in the edit"}</p>
      <h1 className="font-serif text-[clamp(3.5rem,12vw,9rem)] leading-none">{title}</h1>
      <p className="mt-6 max-w-md text-ash">{line}</p>
      <Link href="/" className="mt-10 rounded-full bg-bone px-6 py-3 font-semibold text-ink">← Back to the opening scene</Link>
    </section>
  );
}
