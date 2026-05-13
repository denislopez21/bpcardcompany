import React from "react";
import { Radio, Link as LinkIcon, ArrowUp } from "lucide-react";

export default function Footer({ company }) {
    const whatnot = company?.whatnot_url || "https://www.whatnot.com/s/MVLR5SbQ";
    const linktree = company?.linktree_url || "https://linktr.ee/fds66yrs24";

    return (
        <footer
            data-testid="footer"
            className="relative border-t border-white/10 bg-black overflow-hidden"
        >
            <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />
            <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
                <div className="grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7">
                        <h2 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tighter leading-[0.85]">
                            ENTER THE
                            <br />
                            <span className="neon-text-green">BATTLE</span>GROUND.
                        </h2>
                        <p className="mt-6 max-w-xl text-zinc-500 font-mono-display text-sm leading-relaxed">
                            Bo Jack Battleground — a BP Card Company production. Build the
                            deck. Hold the line. Drop the mythic.
                        </p>
                    </div>
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                        <a
                            href={whatnot}
                            target="_blank"
                            rel="noreferrer"
                            data-testid="footer-whatnot"
                            className="group p-6 border border-white/10 hover:border-[#FF003C]/60 transition-colors clip-tactical"
                        >
                            <Radio className="h-5 w-5 text-[#FF003C] mb-3" />
                            <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                Live On
                            </div>
                            <div className="font-display font-black text-lg text-white uppercase mt-1">
                                Whatnot
                            </div>
                        </a>
                        <a
                            href={linktree}
                            target="_blank"
                            rel="noreferrer"
                            data-testid="footer-linktree"
                            className="group p-6 border border-white/10 hover:border-[#39FF14]/60 transition-colors clip-tactical"
                        >
                            <LinkIcon className="h-5 w-5 text-[#39FF14] mb-3" />
                            <div className="text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                                All Channels
                            </div>
                            <div className="font-display font-black text-lg text-white uppercase mt-1">
                                Linktree
                            </div>
                        </a>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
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
                                © {new Date().getFullYear()} · All Mythics Reserved
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500">
                        <span>Hold the line.</span>
                        <a
                            href="#top"
                            data-testid="footer-back-to-top"
                            className="flex items-center gap-2 hover:text-[#39FF14] transition-colors"
                        >
                            Back to top
                            <ArrowUp className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
