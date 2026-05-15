import React, { useState, useMemo } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Zap } from "lucide-react";

const ELEMENT_STYLES = {
    Super: "text-amber-300 border-amber-300/60",
    Ice: "text-sky-300 border-sky-300/60",
    Fire: "text-orange-400 border-orange-400/60",
    Steel: "text-zinc-300 border-zinc-300/60",
    "": "text-white border-white/40",
};

export default function CardShowcase({ cards = [] }) {
    const elements = useMemo(() => {
        const set = new Set(cards.map((c) => c.element).filter(Boolean));
        return ["ALL", ...Array.from(set)];
    }, [cards]);

    const [active, setActive] = useState("ALL");
    const filtered = cards.filter((c) => active === "ALL" || c.element === active);

    return (
        <section
            id="cards"
            data-testid="cards-section"
            className="relative py-28 sm:py-36 border-t border-white/5 bg-black"
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeader
                        label="02 — Arsenal"
                        title="The arena roster."
                        subtitle="Featured cards from the BoBA universe — debut prints, autographed inserts, and rookie power-ups. We don't print them, we break them — live on Whatnot, every day."
                    />
                    <div className="flex flex-wrap gap-2">
                        {elements.map((f) => (
                            <button
                                key={f}
                                onClick={() => setActive(f)}
                                data-testid={`element-filter-${f.toLowerCase()}`}
                                className={`px-4 h-10 text-[10px] uppercase tracking-[0.3em] font-mono-display border transition-all ${
                                    active === f
                                        ? "border-white bg-white text-black"
                                        : "border-white/15 text-zinc-400 hover:border-white/40 hover:text-white"
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((card) => (
                        <CardTile key={card.id} card={card} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function CardTile({ card }) {
    const elementClass = ELEMENT_STYLES[card.element] || ELEMENT_STYLES[""];
    return (
        <div
            data-testid={`card-${card.id}`}
            className="lift group relative bg-[#0a0a0a] border border-white/10 hover:border-white/30 transition-colors"
        >
            {/* Full card art — preserves the printed design */}
            <div className="relative bg-black overflow-hidden">
                <img
                    src={card.image_url}
                    alt={card.name}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                />
            </div>

            <div className="p-5 border-t border-white/5">
                <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0">
                        <h3 className="font-display font-black text-lg text-white uppercase leading-tight tracking-tight truncate">
                            {card.name}
                        </h3>
                        {card.subtitle && (
                            <p className="text-[10px] font-mono-display tracking-[0.2em] uppercase text-zinc-500 mt-1">
                                {card.subtitle}
                            </p>
                        )}
                    </div>
                    <div className="shrink-0 text-right">
                        <div className="font-display font-black text-2xl text-white leading-none">
                            {card.power}
                        </div>
                        <div className="text-[9px] font-mono-display tracking-[0.3em] uppercase text-zinc-500 mt-1">
                            POWER
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap mb-3">
                    {card.element && (
                        <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] font-mono-display uppercase tracking-[0.3em] border bg-black/60 ${elementClass}`}
                        >
                            <Zap className="h-3 w-3" />
                            {card.element}
                        </span>
                    )}
                    {card.series && (
                        <span className="px-2.5 py-1 text-[9px] font-mono-display uppercase tracking-[0.3em] border border-white/15 bg-black/60 text-zinc-300">
                            {card.series}
                        </span>
                    )}
                </div>

                <p className="text-xs text-zinc-400 font-mono-display leading-relaxed">
                    {card.description}
                </p>
            </div>
        </div>
    );
}
