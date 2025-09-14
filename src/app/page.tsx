// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <section
      className="
        relative h-screen text-white overflow-hidden
        flex flex-col items-center
      "
    >
      <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 text-sm font-semibold">
        <Link href="/" className="px-4 py-1.5 rounded-full bg-mint text-ink">HOME</Link>
        <Link href="/about" className="hover:underline">ABOUT</Link>
        <Link href="/work" className="hover:underline">WORK</Link>
        <Link href="/contact" className="hover:underline">CONTACT</Link>
      </nav>

      <h1
        className="
    absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
    leading-none font-extrabold tracking-[0.05em]
    text-center z-10 pointer-events-none
  "
        style={{
          fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
          fontSize: "clamp(6rem, 12vw, 19rem)", // responsive
        }}
      >
        PORTFOLIO
      </h1>

      <div className="absolute left-8 bottom-8 max-w-md text-[12px] sm:text-sm md:text-base space-y-1">
        <p>WRITING VISIONS, DIRECTING EMOTIONS.</p>
        <p>STORIES THAT BREATHE ON SCREEN.</p>
        <p>FROM SCRIPT TO SCREEN, WITH SOUL.</p>
      </div>

      <div className="absolute right-8 bottom-8 text-right text-xs sm:text-sm text-white/85">
        <div className="uppercase tracking-wide">CREATED</div>
        <div className="mt-1 font-semibold">SEPTEMBER / 2025</div>
      </div>
    </section>
  );
}