// src/app/contact/page.tsx
import Link from "next/link";
import { Mail, Phone } from "lucide-react"; 

export default function Contact() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-[#BD444B] to-[#7a2d30] text-white">
      {/* NAV */}
      <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 text-sm font-semibold">
        <Link href="/" className="hover:underline">HOME</Link>
        <Link href="/about" className="hover:underline">ABOUT</Link>
        <Link href="/work" className="hover:underline">WORK</Link>
        <span className="px-4 py-1.5 rounded-full bg-paper text-ink">CONTACT</span>
      </nav>

      {/* TITLE */}
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-12 text-center">
        <h1
          className="font-extrabold leading-none text-white drop-shadow-lg"
          style={{
            fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
            fontSize: "clamp(5rem, 12vw, 12rem)",
            letterSpacing: "0.04em",
          }}
        >
          CONTACT
        </h1>
      </div>

      {/* CONTACT INFO */}
      <div className="mx-auto max-w-4xl px-6 grid sm:grid-cols-2 gap-8">
        {/* Phone */}
        <div className="rounded-2xl bg-white/10 backdrop-blur p-6 border border-white/20 hover:bg-white/20 transition">
          <Phone className="w-8 h-8 text-mint mb-4" />
          <h3 className="text-lg font-bold uppercase">Tel.</h3>
          <p className="text-xl tracking-wide mt-1">095-756-5128</p>
        </div>

        {/* Email */}
        <div className="rounded-2xl bg-white/10 backdrop-blur p-6 border border-white/20 hover:bg-white/20 transition">
          <Mail className="w-8 h-8 text-mint mb-4" />
          <h3 className="text-lg font-bold uppercase">Email.</h3>
          <p className="text-xl tracking-wide mt-1">jokekajik2101@gmail.com</p>
        </div>
      </div>
    </section>
  );
}