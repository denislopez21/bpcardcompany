import React from "react";
import { ArrowUp, ArrowUpRight, Instagram, Youtube, Facebook } from "lucide-react";

const SOCIALS = [
    {
        name: "Whatnot",
        href: "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink",
        icon: (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm5 14H7l3-8 2 5 2-4Z" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/bpcardcompany?igsh=MXVsZjVmbHFhem13bg%3D%3D",
        icon: <Instagram className="h-4 w-4" />,
    },
    {
        name: "TikTok",
        href: "https://www.tiktok.com/@bp.card.company?_r=1&_t=ZT-94SqZGKwa5O",
        icon: (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.83a8.16 8.16 0 0 0 4.77 1.52V6.93a4.85 4.85 0 0 1-1.84-.24Z" />
            </svg>
        ),
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@bpcardcompany",
        icon: <Youtube className="h-4 w-4" />,
    },
    {
        name: "X (Twitter)",
        href: "https://x.com/bpcardcompany?s=21&t=J-S97E3eC-ILxDh44ocuXw",
        icon: (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: "Facebook",
        href: "https://facebook.com/share/1NC1D5CFri/?mibextid=wwXIfr",
        icon: <Facebook className="h-4 w-4" />,
    },
    {
        name: "Discord",
        href: "https://discord.com/invite/KQkktD685",
        icon: (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.075.075 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.099.246.198.373.292a.077.077 0 0 1-.006.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.157 2.418zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
        ),
    },
];

export default function Footer({ company }) {
    const whatnot = company?.whatnot_url || SOCIALS[0].href;
    const linktree = company?.linktree_url || "https://linktr.ee/fds66yrs24";

    return (
        <footer
            data-testid="footer"
            className="relative border-t border-white/10 bg-black overflow-hidden"
        >
            <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
                <div className="grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7">
                        <h2 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tighter leading-[0.85]">
                            Enter the
                            <br />
                            <span className="text-zinc-500">arena.</span>
                        </h2>
                        <p className="mt-8 max-w-xl text-zinc-500 font-mono-display text-sm leading-relaxed">
                            BoBA — Bo Jackson Battle Arena — covered live, broken, and
                            championed by BP Card Company. Daily streams. Daily giveaways.
                            One community.
                        </p>
                    </div>
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                        <a
                            href={whatnot}
                            target="_blank"
                            rel="noopener"
                            data-testid="footer-whatnot"
                            className="group p-6 border border-white/10 hover:border-white/30 transition-colors lift"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                    Live On
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-white transition-colors" />
                            </div>
                            <div className="font-display font-black text-lg text-white uppercase">
                                Whatnot
                            </div>
                        </a>
                        <a
                            href={linktree}
                            target="_blank"
                            rel="noopener"
                            data-testid="footer-linktree"
                            className="group p-6 border border-white/10 hover:border-white/30 transition-colors lift"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                    All Channels
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-white transition-colors" />
                            </div>
                            <div className="font-display font-black text-lg text-white uppercase">
                                Linktree
                            </div>
                        </a>
                    </div>
                </div>

                {/* Social row */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <div className="flex items-center gap-3 mb-5">
                        <span className="h-px w-8 bg-white/40" />
                        <span className="text-[10px] font-mono-display tracking-[0.4em] text-zinc-400 uppercase">
                            Follow BP Card Co
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {SOCIALS.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target="_blank"
                                rel="noopener"
                                aria-label={s.name}
                                data-testid={`social-${s.name.toLowerCase().replace(/[^a-z]/g, "")}`}
                                className="group flex items-center gap-2 px-4 h-11 border border-white/10 text-zinc-400 hover:text-white hover:border-white/40 hover:bg-white/[0.03] transition-colors"
                            >
                                {s.icon}
                                <span className="text-[10px] font-mono-display tracking-[0.3em] uppercase">
                                    {s.name}
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <img
                            src="/bp-logo.jpg"
                            alt="BP Card Co"
                            className="h-9 w-9 rounded-full border border-white/15"
                        />
                        <div>
                            <div className="font-display font-black text-xs text-white uppercase tracking-wider">
                                BP Card Company
                            </div>
                            <div className="text-[10px] font-mono-display text-zinc-500 tracking-[0.25em] uppercase mt-0.5">
                                © {new Date().getFullYear()} · All rights reserved
                            </div>
                        </div>
                    </div>

                    <a
                        href="#top"
                        data-testid="footer-back-to-top"
                        className="flex items-center gap-2 text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors"
                    >
                        Back to top
                        <ArrowUp className="h-3.5 w-3.5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
