// src/app/work/page.tsx
import Link from "next/link";
import Image from "next/image";  
import { works } from "@/data/works";

export default function Work() {
  return (
    <section className="relative w-full min-h-screen bg-[#3F8B5A] text-white">
      {/* Header (sticky) */}
      <div className="sticky top-0 z-50 bg-[#3F8B5A]">
        <nav className="mx-auto w-fit flex items-center gap-6 text-sm font-semibold py-6">
          <Link href="/" className="hover:underline">HOME</Link>
          <Link href="/about" className="hover:underline">ABOUT</Link>
          <span className="px-4 py-1.5 rounded-full bg-paper/90 text-ink">WORK</span>
          <Link href="/contact" className="hover:underline">CONTACT</Link>
        </nav>

        <div className="mx-auto max-w-7xl px-6 pb-6">
          <h1
            className="text-center leading-none font-extrabold"
            style={{
              fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
              fontSize: "clamp(5rem, 12vw, 12rem)",
              letterSpacing: "0.04em",
            }}
          >
            WORK
          </h1>
        </div>
      </div>

      {/* GRID */}
       <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 grid gap-8 md:grid-cols-3">
        {works.map((w) => (
          <Link
            key={w.slug}
            href={`/work/${w.slug}`}
            className="group block bg-white/10 rounded-xl p-4 border border-white/30 focus:outline-none focus:ring-2 focus:ring-mint/80"
            aria-label={`Open ${w.title}`}
          >
            {/* รูป 16:9 */}
            <div className="relative aspect-[16/9] rounded-md overflow-hidden border-[6px] border-white bg-white/5">
              <Image
                src={w.image}
                alt={w.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw"
                priority={false}
              />
            </div>

            <h3
              className="mt-5 text-xl font-extrabold group-hover:underline"
              style={{
                fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
                letterSpacing: "0.02em",
              }}
            >
              {w.title} | {w.year}
            </h3>
            <p className="text-sm/relaxed text-white/90 uppercase tracking-wide">
              {w.role}
            </p>
            <p className="mt-3 text-sm/relaxed text-white/85 line-clamp-3">
              {w.desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}