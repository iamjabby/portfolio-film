// src/app/about/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section className="relative w-full bg-[#EBE8E2] text-black">
      <div className="sticky top-0 z-50 bg-[#BD444B]">
        <nav className="mx-auto w-fit flex items-center gap-6 text-sm font-semibold py-6">
          <Link
            href="/"
            className="px-3 py-1 rounded-full text-paper hover:text-mint transition"
          >
            HOME
          </Link>
          <span className="px-3 py-1 rounded-full bg-teal text-paper">ABOUT</span>
          <Link
            href="/work"
            className="px-3 py-1 rounded-full text-paper hover:text-mint transition"
          >
            WORK
          </Link>
          <Link
            href="/contact"
            className="px-3 py-1 rounded-full text-paper hover:text-mint transition"
          >
            CONTACT
          </Link>
        </nav>
      </div>

      <div className="w-full">

        <div className="relative h-10 overflow-hidden bg-[#EBE8E2]">
          <div
            className="absolute inset-0 flex w-max items-center animate-[marquee_20s_linear_infinite]"
            aria-hidden="true"
          >
            {/* SEGMENT 1 */}
            <span
              className="mx-6 text-[20px] sm:text-xl font-extrabold text-[#498757] tracking-widest"
              style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
            >
              ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺
            </span>
            {/* SEGMENT 2 */}
            <span
              className="mx-6 text-[20px] sm:text-xl font-extrabold text-[#498757] tracking-widest"
              style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
            >
              ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺
            </span>
          </div>
        </div>

        <div className="h-2 bg-[#BD444B]" />
      </div>

      {/* ============ Section 1: Intro ============ */}
      <div className="relative min-h-screen flex items-start pt-12 md:pt-16 px-8 lg:px-16 overflow-hidden">
        {/* Left content */}
        <div className="flex-1 relative z-20">
          {/* Title */}
          <h1
            className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] font-extrabold leading-none text-green-700"
            style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
          >
            I’M <br /> JULALUCK <br /> YETA
          </h1>

          {/* Info text */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-base">
            {/* LEFT COLUMN */}
            <div className="space-y-4">
              {/* Name */}
              <div>
                <p className="font-bold tracking-wide text-ink">NAME – SURNAME</p>
                <p className="text-black/80">JULALUCK YETA</p>
              </div>

              {/* Nickname */}
              <div>
                <p className="font-bold tracking-wide text-ink">NICKNAME</p>
                <p className="text-black/80">JOKER</p>
              </div>

              {/* Birthday */}
              <div>
                <p className="font-bold tracking-wide text-ink">BIRTHDAY</p>
                <p className="text-black/80">21 JANUARY 2003</p>
              </div>

              {/* Languages */}
              <div>
                <p className="font-bold tracking-wide text-ink">LANGUAGES</p>
                <p className="text-black/80">
                  Thai: Native Speaker <br />
                  English: Basic proficiency (CEFR A2, TOEIC 425)
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-4">
              {/* Location */}
              <div>
                <p className="font-bold tracking-wide text-ink">LOCATION</p>
                <p className="text-black/80">CHIANG MAI, THAILAND</p>
              </div>

              {/* Skills */}
              <div>
                <p className="font-bold tracking-wide text-ink">SKILLS</p>
                <ul className="list-disc list-inside text-black/80">
                  <li>Screenwriting</li>
                  <li>Directing</li>
                  <li>Editing</li>
                </ul>
              </div>

            </div>
          </div>
        </div>

        {/* Right big image placeholder */}
        <div className="flex-1 flex justify-center relative z-10">
          <div
            className="
      relative w-[300px] sm:w-[400px] md:w-[480px] lg:w-[520px]
      aspect-[3/4] rounded-xl overflow-hidden border-[6px] border-black/20 shadow-md
    "
            aria-label="Intro hero image"
          >
            <Image
              src="/images/IMG_2942.JPG"
              alt="Julaluck portrait"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      <div className="w-full">

        <div className="h-6 bg-[#BD444B]" />

        <div className="relative h-16 overflow-hidden bg-[#EBE8E2]">

          <div
            className="absolute inset-0 whitespace-nowrap flex items-center animate-[marquee_18s_linear_infinite]"
            aria-hidden="true"
          >
            <span
              className="mx-6 text-[28px] sm:text-[32px] font-extrabold text-[#498757] tracking-wider"
              style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
            >
              ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺
            </span>
            <span
              className="mx-6 text-[28px] sm:text-[32px] font-extrabold text-[#498757] tracking-wider"
              style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
            >
              ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺
            </span>
          </div>
        </div>

        <div className="h-6 bg-[#BD444B]" />
      </div>

      {/* ============ Section 2: Education ============ */}
      <div className="relative min-h-screen px-8 lg:px-16 overflow-hidden pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT */}
          <div className="lg:col-span-12">
            <h1
              className="leading-none font-extrabold text-[#B74040] text-center
  w-full"
              style={{
                fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
                fontSize: "clamp(4rem, 10vw, 10rem)",
              }}
            >
              EDUCATION
            </h1>

            {/* Card  */}
            <div className="mt-8 rounded-2xl border border-black/15 bg-white/70 backdrop-blur p-8 max-w-4xl mx-auto">
              {/* University + Year */}
              <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-black/20">
                <div className="text-2xl font-extrabold tracking-wide text-[#2E2E2E]">
                  CHIANG MAI UNIVERSITY
                </div>
                <div className="text-2xl text-[#555] italic">2021 – 2025</div>
              </div>

              <div className="mt-4 space-y-3 text-sm sm:text-base">
                <p className="text-lg font-semibold tracking-wide text-[#B74040]">
                  BACHELOR&apos;S DEGREE
                </p>
                <p className="text-black/80">
                  SOFTWARE ENGINEERING (INTERNATIONAL PROGRAM)
                </p>
                <p className="text-black/60">
                  COLLEGE OF ARTS MEDIA AND TECHNOLOGY <span className="font-medium">(CAMT)</span>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ===== Divider  ===== */}
      <div className="w-full">
        <div className="h-4 bg-[#BD444B]" />
        <div
          className="
      relative h-10 overflow-hidden bg-[#EBE8E2]
      [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]
    "
        >
          <div
            className="absolute inset-0 flex w-max items-center animate-[marquee_20s_linear_infinite] will-change-transform"
            aria-hidden="true"
          >
            {/* SEGMENT 1 */}
            <div className="flex items-center shrink-0 pr-12">
              <span
                className="text-[14px] sm:text-sm font-extrabold tracking-widest text-[#498757]"
                style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
              >
                ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺
              </span>
            </div>
            {/* SEGMENT 2 */}
            <div className="flex items-center shrink-0 pr-12" aria-hidden="true">
              <span
                className="text-[14px] sm:text-sm font-extrabold tracking-widest text-[#498757]"
                style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
              >
                ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺ ABOUT ME ✺
              </span>
            </div>
          </div>
        </div>
        <div className="h-4 bg-[#BD444B]" />
      </div>
    </section>
  );
}