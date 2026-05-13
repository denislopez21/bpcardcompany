import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer({ company }) {
    const whatnot = company?.whatnot_url || "https://www.whatnot.com/user/bpcardcompany?sender_id=39141297&sharing_channel=copyLink";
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
                            Bo Jackson Battle Arena Cards — a BP Card Company production. Build
                            the deck. Hold the line. Drop the mythic.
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

                <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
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
