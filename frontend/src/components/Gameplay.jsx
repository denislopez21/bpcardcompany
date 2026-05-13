import React from "react";
import { SectionHeader } from "@/components/LiveStream";

export default function Gameplay({ steps = [] }) {
    return (
        <section
            id="gameplay"
            data-testid="gameplay-section"
            className="relative py-28 sm:py-36 border-t border-white/5 bg-black"
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
                <SectionHeader
                    label="03 — How to Play"
                    title="Five steps to victory."
                    subtitle="From box to mythic finish. The rules are simple. The plays are not."
                />

                <div className="mt-14 grid lg:grid-cols-2 gap-4">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            data-testid={`gameplay-step-${step.order}`}
                            className="group flex gap-6 sm:gap-8 p-7 sm:p-8 border border-white/10 hover:border-white/30 bg-[#0a0a0a] transition-colors lift"
                        >
                            <div className="font-display font-black text-4xl sm:text-5xl text-white/80 leading-none w-14 shrink-0">
                                {String(step.order).padStart(2, "0")}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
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
            </div>
        </section>
    );
}
