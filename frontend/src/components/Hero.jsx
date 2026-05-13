import React from "react";
import { ChevronRight, Radio, Swords } from "lucide-react";

export default function Hero({ isLive }) {
    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative min-h-screen pt-24 overflow-hidden"
        >
            {/* Layered background */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?crop=entropy&cs=srgb&fm=jpg&q=85&w=2400"
                    alt=""
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/60 to-[#050505]" />
                <div className="absolute inset-0 bg-tactical-grid opacity-60" />
                <div className="absolute inset-0 bg-scanlines" />
            </div>

            {/* Top HUD strip */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 mt-2">
                <div className="flex items-center justify-between text-[10px] font-mono-display tracking-[0.3em] text-zinc-500 uppercase">
                    <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full" />
                        SYSTEM: ONLINE
                    </div>
                    <div className="hidden sm:flex items-center gap-3">
                        <span>SECTOR 07 · BATTLEGROUND</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span>v1.4 · LIVE</span>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 pt-12 sm:pt-20 pb-32">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-8">
                        <div className="flex items-center gap-3 mb-6 fade-up">
                            <span className="h-px w-12 bg-[#39FF14]" />
                            <span className="text-[10px] font-mono-display tracking-[0.4em] text-[#39FF14] uppercase">
                                BP Card Company Presents
                            </span>
                        </div>

                        <h1
                            data-testid="hero-title"
                            className="font-display font-black uppercase leading-[0.85] tracking-tighter text-white fade-up"
                            style={{ animationDelay: "0.1s" }}
                        >
                            <span className="block text-5xl sm:text-7xl lg:text-8xl">
                                BO JACK
                            </span>
                            <span className="block text-5xl sm:text-7xl lg:text-8xl mt-2">
                                <span className="neon-text-green">BATTLE</span>
                                <span className="text-white">GROUND</span>
                            </span>
                        </h1>

                        <p
                            data-testid="hero-subtitle"
                            className="mt-8 max-w-2xl text-zinc-400 text-sm sm:text-base leading-relaxed font-mono-display fade-up"
                            style={{ animationDelay: "0.25s" }}
                        >
                            A tactical trading card game forged for the streamers, the
                            breakers, and the battle-hardened. Build your pack. Hold the
                            line. Drop the mythic.
                        </p>

                        <div
                            className="mt-10 flex flex-wrap items-center gap-4 fade-up"
                            style={{ animationDelay: "0.4s" }}
                        >
                            <a
                                href="https://www.whatnot.com/s/MVLR5SbQ"
                                target="_blank"
                                rel="noreferrer"
                                data-testid="hero-whatnot-btn"
                                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#39FF14] text-black font-mono-display text-xs uppercase tracking-[0.3em] font-semibold hover:bg-white transition-colors clip-tactical"
                            >
                                <Radio className="h-4 w-4" />
                                Watch Live on Whatnot
                                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#cards"
                                data-testid="hero-cards-btn"
                                className="group inline-flex items-center gap-3 px-7 py-4 border border-white/20 text-white font-mono-display text-xs uppercase tracking-[0.3em] hover:border-[#39FF14] hover:text-[#39FF14] transition-colors"
                            >
                                <Swords className="h-4 w-4" />
                                Explore the Cards
                            </a>
                        </div>

                        {/* Stats row */}
                        <div
                            className="mt-16 grid grid-cols-3 gap-4 max-w-xl fade-up"
                            style={{ animationDelay: "0.55s" }}
                        >
                            {[
                                { k: "84+", v: "CARDS IN ROTATION" },
                                { k: "06", v: "MYTHIC TIERS" },
                                { k: "24/7", v: "BREAK CULTURE" },
                            ].map((s, i) => (
                                <div
                                    key={i}
                                    data-testid={`hero-stat-${i}`}
                                    className="border-l-2 border-[#39FF14]/60 pl-4"
                                >
                                    <div className="font-display font-black text-3xl text-white">
                                        {s.k}
                                    </div>
                                    <div className="text-[10px] font-mono-display tracking-[0.25em] text-zinc-500 mt-1">
                                        {s.v}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right HUD panel */}
                    <div className="hidden lg:flex lg:col-span-4 flex-col gap-4">
                        <div
                            data-testid="hero-hud-status"
                            className="border border-white/10 bg-black/60 backdrop-blur-md p-5 clip-tactical"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-mono-display tracking-[0.3em] text-zinc-500 uppercase">
                                    Battlenet Status
                                </span>
                                <span
                                    className={`text-[10px] font-mono-display tracking-[0.3em] ${
                                        isLive
                                            ? "text-[#FF003C]"
                                            : "text-[#39FF14]"
                                    } uppercase flicker`}
                                >
                                    {isLive ? "LIVE FIRE" : "STANDBY"}
                                </span>
                            </div>
                            <div className="space-y-3 text-[11px] font-mono-display">
                                {[
                                    ["NEXT DROP", isLive ? "NOW" : "T-02:14:00"],
                                    ["ACTIVE PLAYERS", "12,840"],
                                    ["LATEST SET", "SET 02 / ASH & OVERRIDE"],
                                    ["BREAK QUEUE", "OPEN"],
                                ].map((row, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between border-b border-white/5 pb-2"
                                    >
                                        <span className="text-zinc-500">{row[0]}</span>
                                        <span className="text-white">{row[1]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border border-[#39FF14]/40 bg-[#39FF14]/5 p-5 clip-tactical">
                            <div className="text-[10px] font-mono-display tracking-[0.3em] text-[#39FF14] uppercase mb-2">
                                // Transmission
                            </div>
                            <p className="text-xs text-zinc-300 leading-relaxed font-mono-display">
                                Set 02 boxes ship with a guaranteed Epic+. Mythic odds
                                doubled for the launch weekend on Whatnot.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Marquee */}
            <div className="absolute bottom-0 left-0 right-0 border-y border-white/10 bg-black/60 backdrop-blur-md py-3 overflow-hidden no-x-scroll z-10">
                <div className="marquee-track flex gap-12 whitespace-nowrap text-xs font-mono-display tracking-[0.3em] uppercase text-zinc-400">
                    {Array(2)
                        .fill(0)
                        .map((_, idx) => (
                            <div
                                key={idx}
                                className="flex gap-12"
                                aria-hidden={idx === 1}
                            >
                                <span className="text-[#39FF14]">// BO JACK BATTLEGROUND</span>
                                <span>SET 02 — ASH &amp; OVERRIDE — OUT NOW</span>
                                <span className="text-[#FF003C]">// LIVE BREAKS WEEKLY</span>
                                <span>WHATNOT EXCLUSIVE DROPS</span>
                                <span className="text-[#39FF14]">// HOLD THE LINE</span>
                                <span>BP CARD COMPANY</span>
                                <span>FACTIONS: IRON PACK · NEON SYNDICATE</span>
                                <span className="text-[#FF003C]">// MYTHIC ODDS DOUBLED</span>
                            </div>
                        ))}
                </div>
            </div>
        </section>
    );
}
