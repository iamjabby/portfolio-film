// src/app/work/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/data/works";
import Image from "next/image"; // << ต้อง import

type Params = { slug: string };

export function generateStaticParams() {
    return works.map((w) => ({ slug: w.slug }));
}

export default async function WorkDetail({
    params,
}: {
    params: Promise<Params>;
}) {
    const { slug } = await params;
    const work = works.find((w) => w.slug === slug);
    if (!work) return notFound();

    return (
        <section className="relative w-full min-h-screen bg-[#EBE8E2] text-[#222]">
            {/* HEADER */}
            <div className="sticky top-0 z-50 bg-[#EBE8E2]/85 backdrop-blur">
                <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-5">
                    <Link
                        href="/work"
                        className="inline-block px-4 py-2 rounded-full border border-[#222]/25 hover:bg-[#222]/5 text-sm font-semibold"
                    >
                        ← Back to Work
                    </Link>
                    <nav className="flex items-center gap-6 text-sm font-semibold">
                        <Link href="/" className="hover:underline">HOME</Link>
                        <Link href="/about" className="hover:underline">ABOUT</Link>
                        <span className="px-4 py-1.5 rounded-full bg-teal text-ink">WORK</span>
                        <Link href="/contact" className="hover:underline">CONTACT</Link>
                    </nav>
                </div>
            </div>

            {/* BODY */}
            <div className="mx-auto max-w-7xl px-6 pt-6 pb-16">
                <h1
                    className="leading-none font-extrabold text-[#C24747] text-center"
                    style={{
                        fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
                        fontSize: "clamp(4rem, 10vw, 12rem)",
                        letterSpacing: "0.03em",
                    }}
                >
                    {work.title}
                </h1>

                {/* DIVIDER + YEAR */}
                <div className="mt-6 flex items-center justify-center gap-4">
                    <div className="h-[3px] flex-1 max-w-[240px] bg-[#C24747]/70" />
                    <div className="text-xl font-extrabold text-[#222]">{work.year}</div>
                    <div className="h-[3px] flex-1 max-w-[240px] bg-[#C24747]/70" />
                </div>

                {/* CONTENT */}
                <div className="mt-10 grid md:grid-cols-2 gap-10 items-start">
                    {/* รูป */}
                    <div
                        className="relative rounded-xl overflow-hidden border-[6px] border-[#ddd] bg-white/70 aspect-[16/11]"
                        aria-label="Hero image"
                    >
                        {work.image ? (
                            <Image
                                src={work.image}
                                alt={work.title}
                                fill
                                className="object-cover"
                                sizes="(min-width: 768px) 50vw, 100vw"
                                priority
                            />
                        ) : (
                            <span className="absolute inset-0 grid place-items-center text-xs text-black/50">
                                [ HERO IMAGE ]
                            </span>
                        )}
                    </div>

                    {/* รายละเอียด */}
                    <div className="leading-relaxed">
                        <h2
                            className="text-2xl font-extrabold mb-1"
                            style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}
                        >
                            {work.title}
                        </h2>
                        <p className="text-sm uppercase tracking-wide text-black/70">{work.role}</p>

                        <div className="mt-5 space-y-4 text-[15px] text-black/85">
                            <p>{work.desc}</p>

                            {/* Production Details */}
                            <ul className="list-disc list-inside text-sm text-black/70 space-y-1">
                                {work.runtime && <li><strong>Runtime:</strong> {work.runtime}</li>}
                                {work.genre && <li><strong>Genre:</strong> {work.genre}</li>}
                                {work.year && <li><strong>Year:</strong> {work.year}</li>}
                                {work.screenedAt && <li><strong>Screened at:</strong> {work.screenedAt}</li>}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}