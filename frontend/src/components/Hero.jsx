import React from "react";
import { ArrowRight } from "lucide-react";

export default function Hero({ isLive }) {
    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative min-h-screen pt-24 overflow-hidden bg-black"
        >
            {/* Subtle background */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?crop=entropy&cs=srgb&fm=jpg&q=85&w=2400"
                    alt=""
                    className="w-full h-full object-cover opacity-[0.12] grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
                <div className="absolute inset-0 bg-dots opacity-60" />
            </div>

            {/* Top metadata strip */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 mt-2">
                <div className="flex items-center justify-between text-[10px] font-mono-display tracking-[0.3em] text-zinc-600 uppercase">
                    <span>BP CARD COMPANY</span>
                    <span className="hidden sm:inline">EST. 2025</span>
                    <span>v1.4</span>
                </div>
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 pt-12 sm:pt-24 pb-32">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-9">
                        <div
                            className="flex items-center gap-3 mb-8 fade-up"
                            style={{ animationDelay: "0.05s" }}
                        >
                            <span className="h-px w-12 bg-white/40" />
                            <span className="text-[10px] font-mono-display tracking-[0.4em] text-zinc-400 uppercase">
                                A BP Card Company Production
                            </span>
                        </div>

                        <h1
                            data-testid="hero-title"
                            className="font-display font-black uppercase leading-[0.85] tracking-tighter text-white fade-up"
                            style={{ animationDelay: "0.15s" }}
                        >
                            <span className="block text-[2.5rem] sm:text-7xl lg:text-[6.5rem] whitespace-nowrap">
                                BO JACKSON
                            </span>
                            <span className="block text-[2.5rem] sm:text-7xl lg:text-[6.5rem] mt-1 sm:mt-2 text-zinc-500 whitespace-nowrap">
                                BATTLE ARENA
                            </span>
                            <span className="block text-base sm:text-2xl lg:text-3xl mt-3 sm:mt-4 text-zinc-600 tracking-[0.4em]">
                                CARDS
                            </span>
                        </h1>

                        <p
                            data-testid="hero-subtitle"
                            className="mt-10 max-w-2xl text-zinc-400 text-base sm:text-lg leading-relaxed font-mono-display fade-up"
                            style={{ animationDelay: "0.3s" }}
                        >
                            A tactical trading card game from BP Card Company. Build the deck.
                            Hold the line. We go live on Whatnot{" "}
                            <span className="text-white">every day</span> — card breaks,
                            mythic pulls, and viewer giveaways.
                        </p>

                        <div
                            className="mt-12 flex flex-wrap items-center gap-4 fade-up"
                            style={{ animationDelay: "0.45s" }}
                        >
                            <a
                                href="https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink"
                                target="_blank"
                                rel="noopener"
                                data-testid="hero-whatnot-btn"
                                className="group inline-flex items-center justify-center gap-3 px-5 sm:px-7 h-14 bg-white text-black font-mono-display text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] font-medium hover:bg-zinc-200 transition-colors w-full sm:w-auto"
                            >
                                Watch Live on Whatnot
                                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#cards"
                                data-testid="hero-cards-btn"
                                className="group inline-flex items-center justify-center gap-3 px-5 sm:px-7 h-14 border border-white/15 text-white font-mono-display text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] hover:border-white/40 hover:bg-white/[0.03] transition-colors w-full sm:w-auto"
                            >
                                Explore the Cards
                            </a>
                        </div>

                        {/* Stats row */}
                        <div
                            className="mt-16 sm:mt-20 grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl fade-up"
                            style={{ animationDelay: "0.6s" }}
                        >
                            {[
                                { k: "DAILY", v: "ON WHATNOT" },
                                { k: "05", v: "DEBUT CARDS" },
                                { k: "FREE", v: "GIVEAWAYS" },
                            ].map((s, i) => (
                                <div
                                    key={i}
                                    data-testid={`hero-stat-${i}`}
                                    className="border-t border-white/10 pt-4"
                                >
                                    <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white">
                                        {s.k}
                                    </div>
                                    <div className="text-[9px] sm:text-[10px] font-mono-display tracking-[0.2em] sm:tracking-[0.25em] text-zinc-500 mt-2">
                                        {s.v}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right side: minimal status panel */}
                    <div className="hidden lg:flex lg:col-span-3 flex-col gap-3 mt-12">
                        <div
                            data-testid="hero-status-panel"
                            className="border border-white/10 bg-white/[0.02] p-6"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <span className="text-[10px] font-mono-display tracking-[0.3em] text-zinc-500 uppercase">
                                    Status
                                </span>
                                <span
                                    className={`text-[10px] font-mono-display tracking-[0.3em] uppercase ${
                                        isLive ? "text-live" : "text-zinc-400"
                                    }`}
                                >
                                    {isLive ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-live live-dot" />
                                            LIVE
                                        </span>
                                    ) : (
                                        "STANDBY"
                                    )}
                                </span>
                            </div>
                            <div className="space-y-4 text-[11px] font-mono-display">
                                {[
                                    ["NEXT DROP", isLive ? "NOW" : "SOON"],
                                    ["LATEST SET", "SET 02"],
                                    ["FORMAT", "TCG"],
                                ].map((row, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between border-b border-white/5 pb-3"
                                    >
                                        <span className="text-zinc-500">{row[0]}</span>
                                        <span className="text-white">{row[1]}</span>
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
