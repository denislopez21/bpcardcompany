import React from "react";
import { SectionHeader } from "@/components/LiveStream";
import { Radio, Link as LinkIcon, ArrowUpRight } from "lucide-react";

export default function About({ company }) {
    if (!company) return null;
    return (
        <section
            id="about"
            data-testid="about-section"
            className="relative py-28 sm:py-36 border-t border-white/5"
        >
            <div className="absolute inset-0 opacity-[0.05] bg-noise pointer-events-none" />
            <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <SectionHeader
                            label="// 05 — Command"
                            title={company.tagline}
                            subtitle={company.description}
                        />

                        <div className="mt-10 grid sm:grid-cols-2 gap-4">
                            <a
                                href={company.whatnot_url}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="about-whatnot"
                                className="group relative p-7 bg-[#0A0E17] border border-white/10 hover:border-[#FF003C]/60 transition-colors clip-tactical"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <Radio className="h-6 w-6 text-[#FF003C]" />
                                    <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-[#FF003C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>
                                <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500 mb-1">
                                    Live Channel
                                </div>
                                <div className="font-display font-black text-xl text-white uppercase">
                                    Whatnot
                                </div>
                                <p className="mt-3 text-zinc-400 text-xs font-mono-display leading-relaxed">
                                    Catch every BP Card Co live drop, break and reveal.
                                </p>
                            </a>
                            <a
                                href={company.linktree_url}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="about-linktree"
                                className="group relative p-7 bg-[#0A0E17] border border-white/10 hover:border-[#39FF14]/60 transition-colors clip-tactical"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <LinkIcon className="h-6 w-6 text-[#39FF14]" />
                                    <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-[#39FF14] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>
                                <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500 mb-1">
                                    All Links
                                </div>
                                <div className="font-display font-black text-xl text-white uppercase">
                                    Linktree
                                </div>
                                <p className="mt-3 text-zinc-400 text-xs font-mono-display leading-relaxed">
                                    Every social, every drop, every channel in one place.
                                </p>
                            </a>
                        </div>
                    </div>

                    {/* Right panel: brand spec */}
                    <div className="lg:col-span-5">
                        <div className="border border-white/10 bg-[#0A0E17] clip-tactical p-7">
                            <div className="flex items-center gap-3 mb-6">
                                <img
                                    src="/bp-logo.jpg"
                                    alt="BP Card Co logo"
                                    className="h-16 w-16 rounded-full border border-white/15"
                                />
                                <div>
                                    <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                        ISSUED BY
                                    </div>
                                    <div className="font-display font-black text-lg text-white uppercase">
                                        {company.name}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 text-xs font-mono-display">
                                {[
                                    ["GAME", "BO JACK BATTLEGROUND"],
                                    ["FORMAT", "TRADING CARD GAME"],
                                    ["FACTIONS", "IRON PACK · NEON SYNDICATE"],
                                    ["CHANNELS", "WHATNOT · LINKTREE"],
                                    ["STATUS", "ACTIVE DEPLOYMENT"],
                                ].map((row, i) => (
                                    <div
                                        key={i}
                                        data-testid={`brand-spec-${i}`}
                                        className="flex items-center justify-between border-b border-white/5 pb-3"
                                    >
                                        <span className="text-zinc-500 uppercase tracking-[0.25em]">
                                            {row[0]}
                                        </span>
                                        <span className="text-white uppercase">{row[1]}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 p-4 border border-[#39FF14]/30 bg-[#39FF14]/5 text-[11px] font-mono-display text-zinc-300 leading-relaxed">
                                <span className="text-[#39FF14]">// directive:</span>{" "}
                                Build the deck. Find the line. Drop the mythic.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
