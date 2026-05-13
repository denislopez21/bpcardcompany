import React from "react";
import { Calendar, ArrowUpRight, ChevronRight } from "lucide-react";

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
            className="relative py-28 sm:py-36 border-t border-white/5 bg-black"
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
                <SectionHeader
                    label="01 — Live Operations"
                    title="Watch the breaks. Catch the pulls."
                    subtitle="Every BP Card Co live stream runs on Whatnot. Live breaks, mythic chases, and surprise card reveals — week in, week out."
                />

                <div className="grid lg:grid-cols-12 gap-6 mt-14">
                    {/* Live now / featured */}
                    <div className="lg:col-span-7">
                        <div
                            data-testid="live-featured"
                            className={`relative border ${
                                live ? "border-live" : "border-white/10"
                            } bg-[#0a0a0a] overflow-hidden`}
                        >
                            <div className="relative aspect-[16/10]">
                                <img
                                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600"
                                    alt="Live stream preview"
                                    className="w-full h-full object-cover opacity-50 grayscale"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                                <div className="absolute top-5 left-5 flex items-center gap-2">
                                    {live ? (
                                        <span
                                            data-testid="live-badge"
                                            className="flex items-center gap-2 px-3 py-1.5 bg-live text-white text-[10px] font-mono-display uppercase tracking-[0.3em] live-dot"
                                        >
                                            <span className="w-1.5 h-1.5 bg-white rounded-full" />
                                            LIVE NOW
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2 px-3 py-1.5 border border-white/20 bg-black/60 text-zinc-300 text-[10px] font-mono-display uppercase tracking-[0.3em]">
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
                                        "BO JACKSON BREAK NIGHT"}
                                </h3>
                                <p className="mt-3 text-zinc-400 text-sm font-mono-display leading-relaxed max-w-2xl">
                                    {(live || streams[0] || {}).description ||
                                        "Live card breaks, raffles, mythic chases and community brackets — every week on Whatnot."}
                                </p>
                                <a
                                    href={
                                        (live || streams[0] || {}).whatnot_url ||
                                        "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink"
                                    }
                                    target="_blank"
                                    rel="noopener"
                                    data-testid="live-cta"
                                    className="mt-6 inline-flex items-center gap-3 px-6 h-12 bg-white text-black font-mono-display text-xs uppercase tracking-[0.3em] font-medium hover:bg-zinc-200 transition-colors"
                                >
                                    {live ? "Join the Stream" : "Open Whatnot"}
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Schedule */}
                    <div className="lg:col-span-5">
                        <div className="border border-white/10 bg-[#0a0a0a] h-full">
                            <div className="flex items-center justify-between px-6 pt-6">
                                <div className="flex items-center gap-2 text-[10px] font-mono-display tracking-[0.3em] text-zinc-300 uppercase">
                                    <Calendar className="h-3.5 w-3.5" />
                                    Stream Schedule
                                </div>
                                <span className="text-[10px] font-mono-display text-zinc-600">
                                    LOCAL TIME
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
                                        rel="noopener"
                                        data-testid={`stream-row-${i}`}
                                        className="group flex items-center gap-4 px-6 py-5 hover:bg-white/[0.02] transition-colors"
                                    >
                                        <div className="font-display font-black text-2xl text-white/80 w-10">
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
                                        <ChevronRight className="h-4 w-4 text-zinc-700 group-hover:text-white group-hover:translate-x-1 transition-all" />
                                    </a>
                                ))}
                            </div>
                            <div className="p-6 border-t border-white/5">
                                <a
                                    href="https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink"
                                    target="_blank"
                                    rel="noopener"
                                    data-testid="schedule-follow-cta"
                                    className="flex items-center justify-center gap-2 w-full h-11 border border-white/15 text-zinc-300 hover:border-white/40 hover:text-white text-[11px] uppercase tracking-[0.3em] font-mono-display transition-colors"
                                >
                                    Follow on Whatnot for Alerts
                                    <ArrowUpRight className="h-3.5 w-3.5" />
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
                <span className="h-px w-10 bg-white/40" />
                <span className="text-[10px] font-mono-display tracking-[0.4em] text-zinc-400 uppercase">
                    {label}
                </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[0.95]">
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
