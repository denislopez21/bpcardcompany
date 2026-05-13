import React, { useState, useMemo } from "react";
import { SectionHeader } from "@/components/LiveStream";
import { Shield, Sword } from "lucide-react";

const RARITY_COLORS = {
    Common: { text: "text-zinc-300", border: "border-zinc-500/40", bg: "bg-zinc-500/10" },
    Rare: { text: "text-sky-300", border: "border-sky-400/40", bg: "bg-sky-400/10" },
    Epic: { text: "text-fuchsia-300", border: "border-fuchsia-400/40", bg: "bg-fuchsia-400/10" },
    Legendary: { text: "text-amber-300", border: "border-amber-400/50", bg: "bg-amber-400/10" },
    Mythic: { text: "text-[#FF003C]", border: "border-[#FF003C]/60", bg: "bg-[#FF003C]/10" },
};

export default function CardShowcase({ cards = [] }) {
    const factions = useMemo(() => {
        const set = new Set(cards.map((c) => c.faction));
        return ["ALL", ...Array.from(set)];
    }, [cards]);

    const [activeFaction, setActiveFaction] = useState("ALL");
    const filtered = cards.filter(
        (c) => activeFaction === "ALL" || c.faction === activeFaction
    );

    return (
        <section
            id="cards"
            data-testid="cards-section"
            className="relative py-28 sm:py-36 border-t border-white/5"
        >
            <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />
            <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeader
                        label="// 02 — Arsenal"
                        title="THE BATTLEGROUND ROSTER"
                        subtitle="Every card belongs to a faction. Every faction has a doctrine. Choose yours."
                    />
                    <div className="flex flex-wrap gap-2">
                        {factions.map((f) => (
                            <button
                                key={f}
                                onClick={() => setActiveFaction(f)}
                                data-testid={`faction-filter-${f.toLowerCase().replace(/\s+/g, "-")}`}
                                className={`px-4 py-2.5 text-[10px] uppercase tracking-[0.3em] font-mono-display border transition-all ${
                                    activeFaction === f
                                        ? "border-[#39FF14] bg-[#39FF14] text-black"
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
    const r = RARITY_COLORS[card.rarity] || RARITY_COLORS.Common;
    return (
        <div
            data-testid={`card-${card.id}`}
            className="card-3d group relative bg-[#0A0E17] border border-white/10 hover:border-[#39FF14]/60 transition-colors clip-tactical"
        >
            <div className="relative aspect-[4/5] overflow-hidden">
                <img
                    src={card.image_url}
                    alt={card.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-[#0A0E17]/30 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span
                        className={`px-2.5 py-1 text-[9px] font-mono-display uppercase tracking-[0.3em] border ${r.border} ${r.text} ${r.bg}`}
                    >
                        {card.rarity}
                    </span>
                    <span className="px-2.5 py-1 text-[9px] font-mono-display uppercase tracking-[0.3em] border border-white/15 bg-black/60 text-zinc-300">
                        {card.faction}
                    </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-display font-black text-xl text-white uppercase leading-tight tracking-tight">
                        {card.name}
                    </h3>
                    <p className="mt-2 text-zinc-500 text-[11px] font-mono-display italic">
                        “{card.flavor}”
                    </p>
                </div>
            </div>

            <div className="px-5 py-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs font-mono-display">
                    <span className="flex items-center gap-1.5 text-[#FF003C]">
                        <Sword className="h-3.5 w-3.5" />
                        <span className="text-white font-display font-bold text-lg">
                            {card.attack}
                        </span>
                    </span>
                    <span className="flex items-center gap-1.5 text-[#39FF14]">
                        <Shield className="h-3.5 w-3.5" />
                        <span className="text-white font-display font-bold text-lg">
                            {card.defense}
                        </span>
                    </span>
                </div>
                <span className="text-[10px] font-mono-display text-zinc-600 uppercase tracking-[0.25em]">
                    BJ-{card.id.slice(0, 4).toUpperCase()}
                </span>
            </div>
            <div className="px-5 pb-5">
                <div className="text-[10px] font-mono-display tracking-[0.25em] uppercase text-[#39FF14] mb-1">
                    // Ability
                </div>
                <p className="text-xs text-zinc-300 font-mono-display leading-relaxed">
                    {card.ability}
                </p>
            </div>
        </div>
    );
}
