import React from "react";
import { SectionHeader } from "@/components/LiveStream";
import { Terminal } from "lucide-react";

export default function Gameplay({ steps = [] }) {
    return (
        <section
            id="gameplay"
            data-testid="gameplay-section"
            className="relative py-28 sm:py-36 border-t border-white/5"
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
                <SectionHeader
                    label="// 03 — Field Manual"
                    title="HOW TO BATTLE"
                    subtitle="Five steps from box to victory. Crack a pack, build the deck, hold the line, and finish with a mythic."
                />

                <div className="mt-14 grid lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7 space-y-3">
                        {steps.map((step, i) => (
                            <div
                                key={step.id}
                                data-testid={`gameplay-step-${step.order}`}
                                className="group flex gap-5 sm:gap-7 p-6 border border-white/10 hover:border-[#39FF14]/60 bg-[#0A0E17] transition-colors clip-tactical"
                            >
                                <div className="font-display font-black text-4xl sm:text-5xl text-[#39FF14] leading-none w-14 shrink-0">
                                    {String(step.order).padStart(2, "0")}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                            STEP {step.order}
                                        </span>
                                        <span className="h-px flex-1 bg-white/10" />
                                    </div>
                                    <h3 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-zinc-400 text-sm font-mono-display leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Terminal panel */}
                    <div className="lg:col-span-5">
                        <div className="border border-white/10 bg-black clip-tactical sticky top-24">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                                <Terminal className="h-3.5 w-3.5 text-[#39FF14]" />
                                <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-400">
                                    bp-cardco@battleground:~
                                </span>
                                <span className="ml-auto text-[10px] font-mono-display text-zinc-600">
                                    RULESET v1.4
                                </span>
                            </div>
                            <div className="p-5 font-mono-display text-[12px] leading-relaxed">
                                <p className="text-zinc-500">$ initiate match</p>
                                <p className="text-[#39FF14] mt-1">
                                    &gt; deck loaded: 40 cards
                                </p>
                                <p className="text-[#39FF14]">
                                    &gt; faction: <span className="text-white">IRON PACK</span>
                                </p>
                                <p className="text-zinc-500 mt-3">$ deploy battleground</p>
                                <p className="text-[#39FF14] mt-1">
                                    &gt; HP: <span className="text-white">25</span> / power:
                                    <span className="text-white"> 03</span>
                                </p>
                                <p className="text-zinc-500 mt-3">$ play_unit "ash_reaper"</p>
                                <p className="text-[#FF003C] mt-1">
                                    &gt; cleave damage: <span className="text-white">+4 / +4</span>
                                </p>
                                <p className="text-zinc-500 mt-3">$ end_turn</p>
                                <p className="text-zinc-400 mt-1">
                                    &gt; opponent deploys: <span className="text-white">VEX-9 SENTINEL</span>
                                </p>
                                <p className="text-zinc-500 mt-3">$ finisher --mythic</p>
                                <p className="text-[#FF003C] mt-1">
                                    &gt; <span className="text-white">BO JACK</span> entering the
                                    battleground...
                                </p>
                                <p className="text-[#39FF14] mt-3 flicker">
                                    &gt; VICTORY <span className="text-white">[ HOLD THE LINE ]</span>
                                </p>
                                <p className="text-zinc-700 mt-4">_</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
