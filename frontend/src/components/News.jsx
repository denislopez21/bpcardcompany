import React from "react";
import { SectionHeader } from "@/components/LiveStream";
import { ArrowUpRight } from "lucide-react";

function formatDate(iso) {
    try {
        return new Date(iso).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    } catch {
        return iso;
    }
}

const TAG_COLORS = {
    RELEASE: "text-[#39FF14] border-[#39FF14]/60 bg-[#39FF14]/10",
    STREAM: "text-[#FF003C] border-[#FF003C]/60 bg-[#FF003C]/10",
    RULES: "text-amber-300 border-amber-400/60 bg-amber-400/10",
    COMMUNITY: "text-sky-300 border-sky-400/60 bg-sky-400/10",
};

export default function News({ posts = [] }) {
    if (posts.length === 0) return null;
    const [feature, ...rest] = posts;

    return (
        <section
            id="news"
            data-testid="news-section"
            className="relative py-28 sm:py-36 border-t border-white/5"
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
                <SectionHeader
                    label="// 04 — Transmissions"
                    title="LATEST FROM THE FRONT"
                    subtitle="Set drops, rules updates, community spotlights — straight from the BP Card Co command room."
                />

                <div className="mt-14 grid lg:grid-cols-12 gap-6">
                    {/* Feature post */}
                    <article
                        data-testid={`news-feature-${feature.id}`}
                        className="lg:col-span-7 group relative overflow-hidden bg-[#0A0E17] border border-white/10 hover:border-[#39FF14]/60 transition-colors clip-tactical"
                    >
                        <div className="relative aspect-[16/10]">
                            <img
                                src={feature.image_url}
                                alt={feature.title}
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-[#0A0E17]/40 to-transparent" />
                            <span
                                className={`absolute top-5 left-5 px-3 py-1.5 text-[10px] font-mono-display uppercase tracking-[0.3em] border ${
                                    TAG_COLORS[feature.tag] ||
                                    "text-zinc-300 border-white/20 bg-black/60"
                                }`}
                            >
                                {feature.tag}
                            </span>
                        </div>
                        <div className="p-7 sm:p-9">
                            <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500 mb-3">
                                {formatDate(feature.published_at)}
                            </div>
                            <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase leading-tight tracking-tight group-hover:neon-text-green transition-all">
                                {feature.title}
                            </h3>
                            <p className="mt-4 text-zinc-400 text-sm font-mono-display leading-relaxed">
                                {feature.excerpt}
                            </p>
                            <div className="mt-6 inline-flex items-center gap-2 text-[10px] font-mono-display tracking-[0.3em] uppercase text-[#39FF14]">
                                Read transmission
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </div>
                        </div>
                    </article>

                    {/* Side posts */}
                    <div className="lg:col-span-5 grid grid-cols-1 gap-6">
                        {rest.slice(0, 3).map((post) => (
                            <article
                                key={post.id}
                                data-testid={`news-card-${post.id}`}
                                className="group flex gap-4 p-5 bg-[#0A0E17] border border-white/10 hover:border-[#39FF14]/60 transition-colors clip-tactical"
                            >
                                <div className="relative w-28 h-28 shrink-0 overflow-hidden">
                                    <img
                                        src={post.image_url}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span
                                            className={`px-2 py-0.5 text-[9px] font-mono-display uppercase tracking-[0.3em] border ${
                                                TAG_COLORS[post.tag] ||
                                                "text-zinc-300 border-white/20 bg-black/60"
                                            }`}
                                        >
                                            {post.tag}
                                        </span>
                                        <span className="text-[10px] font-mono-display text-zinc-500 uppercase tracking-[0.25em]">
                                            {formatDate(post.published_at)}
                                        </span>
                                    </div>
                                    <h4 className="font-display font-black text-sm text-white uppercase leading-tight tracking-tight group-hover:text-[#39FF14] transition-colors">
                                        {post.title}
                                    </h4>
                                    <p className="mt-2 text-zinc-500 text-[11px] font-mono-display leading-relaxed line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
