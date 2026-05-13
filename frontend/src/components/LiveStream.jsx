import React from "react";
import { Radio, Calendar, ExternalLink, ChevronRight } from "lucide-react";

function formatStreamTime(iso) {
    try {
        const d = new Date(iso);
        return d.toLocaleString(undefined, {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    } catch {
        return iso;
    }
}

export default function LiveStream({ streams = [] }) {
    const live = streams.find((s) => s.is_live);
    const upcoming = streams.filter((s) => !s.is_live).slice(0, 4);

    return (
        <section
            id="live"
            data-testid="live-section"
            className="relative py-28 sm:py-36 border-t border-white/5"
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
                <SectionHeader
                    label="// 01 — Live Operations"
                    title="WATCH. PULL. CONQUER."
                    subtitle="Catch every live break and reveal stream on Whatnot. Tune in for mythic pulls, community matches, and surprise card drops."
                />

                <div className="grid lg:grid-cols-12 gap-6 mt-14">
                    {/* Live now / featured */}
                    <div className="lg:col-span-7">
                        <div
                            data-testid="live-featured"
                            className={`relative border ${
                                live
                                    ? "border-[#FF003C]/60 neon-border-red"
                                    : "border-white/10"
                            } bg-[#0A0E17] overflow-hidden clip-tactical`}
                        >
                            <div className="relative aspect-[16/10]">
                                <img
                                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
                                    alt="Live stream preview"
                                    className="w-full h-full object-cover opacity-70"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-[#0A0E17]/40 to-transparent" />
                                <div className="absolute top-5 left-5 flex items-center gap-2">
                                    {live ? (
                                        <span
                                            data-testid="live-badge"
                                            className="flex items-center gap-2 px-3 py-1.5 bg-[#FF003C] text-white text-[10px] font-mono-display uppercase tracking-[0.3em] live-dot"
                                        >
                                            <span className="w-1.5 h-1.5 bg-white rounded-full" />
                                            LIVE NOW
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2 px-3 py-1.5 border border-white/20 bg-black/60 text-zinc-300 text-[10px] font-mono-display uppercase tracking-[0.3em]">
                                            <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full" />
                                            UPCOMING
                                        </span>
                                    )}
                                    <span className="px-3 py-1.5 border border-white/15 bg-black/60 text-zinc-300 text-[10px] font-mono-display uppercase tracking-[0.3em]">
                                        WHATNOT
                                    </span>
                                </div>
                            </div>
                            <div className="p-6 sm:p-8">
                                <div className="text-[10px] font-mono-display tracking-[0.3em] text-zinc-500 uppercase mb-3">
                                    {live
                                        ? "BROADCASTING NOW"
                                        : `STARTS ${formatStreamTime(
                                              (streams[0] || {}).scheduled_at
                                          )}`}
                                </div>
                                <h3
                                    data-testid="live-title"
                                    className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight"
                                >
                                    {(live || streams[0] || {}).title ||
                                        "BO JACK BREAK NIGHT"}
                                </h3>
                                <p className="mt-3 text-zinc-400 text-sm font-mono-display leading-relaxed max-w-2xl">
                                    {(live || streams[0] || {}).description ||
                                        "Live card breaks, raffles, mythic chases and community brackets — every week on Whatnot."}
                                </p>
                                <a
                                    href={
                                        (live || streams[0] || {}).whatnot_url ||
                                        "https://www.whatnot.com/s/MVLR5SbQ"
                                    }
                                    target="_blank"
                                    rel="noreferrer"
                                    data-testid="live-cta"
                                    className="mt-6 inline-flex items-center gap-3 px-6 py-3.5 bg-[#39FF14] text-black font-mono-display text-xs uppercase tracking-[0.3em] font-semibold hover:bg-white transition-colors"
                                >
                                    <Radio className="h-4 w-4" />
                                    {live ? "Join the Stream" : "Open Whatnot"}
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Schedule */}
                    <div className="lg:col-span-5">
                        <div className="border border-white/10 bg-[#0A0E17] clip-tactical h-full">
                            <div className="flex items-center justify-between px-6 pt-6">
                                <div className="flex items-center gap-2 text-[10px] font-mono-display tracking-[0.3em] text-[#39FF14] uppercase">
                                    <Calendar className="h-3.5 w-3.5" />
                                    Stream Schedule
                                </div>
                                <span className="text-[10px] font-mono-display text-zinc-500">
                                    UTC-LOCAL
                                </span>
                            </div>
                            <div className="mt-5 divide-y divide-white/5">
                                {upcoming.length === 0 && (
                                    <div className="px-6 py-10 text-center text-zinc-500 text-sm font-mono-display">
                                        Schedule loading…
                                    </div>
                                )}
                                {upcoming.map((s, i) => (
                                    <a
                                        key={s.id}
                                        href={s.whatnot_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        data-testid={`stream-row-${i}`}
                                        className="group flex items-center gap-4 px-6 py-5 hover:bg-white/[0.02] transition-colors"
                                    >
                                        <div className="font-display font-black text-2xl text-[#39FF14] w-10">
                                            {String(i + 1).padStart(2, "0")}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-[10px] font-mono-display tracking-[0.3em] text-zinc-500 uppercase">
                                                {formatStreamTime(s.scheduled_at)}
                                            </div>
                                            <div className="text-white text-sm font-display uppercase tracking-tight truncate mt-1">
                                                {s.title}
                                            </div>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-[#39FF14] group-hover:translate-x-1 transition-all" />
                                    </a>
                                ))}
                            </div>
                            <div className="p-6 border-t border-white/5">
                                <a
                                    href="https://www.whatnot.com/s/MVLR5SbQ"
                                    target="_blank"
                                    rel="noreferrer"
                                    data-testid="schedule-follow-cta"
                                    className="flex items-center justify-center gap-2 w-full py-3 border border-white/15 text-zinc-300 hover:border-[#39FF14] hover:text-[#39FF14] text-[11px] uppercase tracking-[0.3em] font-mono-display transition-colors"
                                >
                                    Follow on Whatnot for Alerts
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function SectionHeader({ label, title, subtitle }) {
    return (
        <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-[#39FF14]" />
                <span className="text-[10px] font-mono-display tracking-[0.4em] text-[#39FF14] uppercase">
                    {label}
                </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-5 text-zinc-400 text-sm sm:text-base font-mono-display leading-relaxed">
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export { SectionHeader };
