import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { ArrowUpRight } from "lucide-react";

export default function About({ company }) {
    if (!company) return null;
    return (
        <section
            id="about"
            data-testid="about-section"
            className="relative py-28 sm:py-36 border-t border-white/5 bg-black"
        >
            <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <SectionHeader
                            label="05 — About"
                            title={company.tagline}
                            subtitle={company.description}
                        />

                        <div className="mt-12 grid sm:grid-cols-2 gap-4">
                            <a
                                href={company.whatnot_url}
                                target="_blank"
                                rel="noopener"
                                data-testid="about-whatnot"
                                className="group relative p-7 bg-[#0a0a0a] border border-white/10 hover:border-white/30 transition-colors lift"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                        Live Channel
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>
                                <div className="font-display font-black text-2xl text-white uppercase">
                                    Whatnot
                                </div>
                                <p className="mt-3 text-zinc-400 text-xs font-mono-display leading-relaxed">
                                    Daily BoBA card breaks and viewer giveaways from BP Card Co.
                                </p>
                            </a>
                            <a
                                href={company.linktree_url}
                                target="_blank"
                                rel="noopener"
                                data-testid="about-linktree"
                                className="group relative p-7 bg-[#0a0a0a] border border-white/10 hover:border-white/30 transition-colors lift"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                        All Links
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>
                                <div className="font-display font-black text-2xl text-white uppercase">
                                    Linktree
                                </div>
                                <p className="mt-3 text-zinc-400 text-xs font-mono-display leading-relaxed">
                                    Every social, every channel in one place.
                                </p>
                            </a>
                        </div>
                    </div>

                    {/* Right panel: brand spec */}
                    <div className="lg:col-span-5">
                        <div className="border border-white/10 bg-[#0a0a0a] p-7">
                            <div className="flex items-center gap-3 mb-6">
                                <img
                                    src="/bp-logo.jpg"
                                    alt="BP Card Co logo"
                                    className="h-16 w-16 rounded-full border border-white/15"
                                />
                                <div>
                                    <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                        Issued by
                                    </div>
                                    <div className="font-display font-black text-lg text-white uppercase">
                                        {company.name}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 text-xs font-mono-display">
                                {[
                                    ["GAME", "BOBA · BO JACKSON BATTLE ARENA"],
                                    ["BP CARD CO", "LIVE-STREAMING & BREAKING HUB"],
                                    ["ELEMENTS", "SUPER · ICE · FIRE · STEEL"],
                                    ["CHANNELS", "WHATNOT · LINKTREE"],
                                    ["STATUS", "ACTIVE"],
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
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
