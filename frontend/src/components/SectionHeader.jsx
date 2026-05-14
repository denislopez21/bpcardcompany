import React from "react";

export default function SectionHeader({ label, title, subtitle }) {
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
