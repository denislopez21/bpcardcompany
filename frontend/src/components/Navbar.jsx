import React, { useEffect, useState } from "react";
import { Menu, X, Radio, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKS = [
    { label: "Live", href: "#live" },
    { label: "Cards", href: "#cards" },
    { label: "Gameplay", href: "#gameplay" },
    { label: "News", href: "#news" },
    { label: "About", href: "#about" },
];

export default function Navbar({ isLive = false }) {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
                <a
                    href="#top"
                    data-testid="navbar-logo"
                    className="flex items-center gap-3 group"
                >
                    <img
                        src="/bp-logo.jpg"
                        alt="BP Card Company"
                        className="h-10 w-10 rounded-full border border-white/15 group-hover:border-[#39FF14] transition-colors"
                    />
                    <div className="hidden sm:flex flex-col leading-none">
                        <span className="font-display font-black text-sm tracking-wider text-white">
                            BP CARD CO
                        </span>
                        <span className="font-mono-display text-[10px] text-zinc-500 tracking-[0.2em] mt-0.5">
                            BO JACK BATTLEGROUND
                        </span>
                    </div>
                </a>

                <nav className="hidden md:flex items-center gap-1">
                    {LINKS.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-testid={`nav-link-${l.label.toLowerCase()}`}
                            className="px-3 py-2 text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-[#39FF14] transition-colors font-mono-display"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-3">
                    {isLive && (
                        <a
                            href="#live"
                            data-testid="navbar-live-indicator"
                            className="flex items-center gap-2 px-3 py-1.5 border border-[#FF003C]/60 bg-[#FF003C]/10 text-[#FF003C] text-[10px] uppercase tracking-[0.2em] font-mono-display"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#FF003C] live-dot" />
                            LIVE NOW
                        </a>
                    )}
                    <Button
                        asChild
                        data-testid="navbar-whatnot-cta"
                        className="bg-transparent border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black rounded-none font-mono-display uppercase tracking-widest text-[11px] h-9 px-4"
                    >
                        <a
                            href="https://www.whatnot.com/s/MVLR5SbQ"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Radio className="h-3.5 w-3.5 mr-2" />
                            Whatnot
                        </a>
                    </Button>
                </div>

                <button
                    data-testid="navbar-mobile-toggle"
                    className="md:hidden text-white p-2"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div
                    data-testid="navbar-mobile-menu"
                    className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-xl"
                >
                    <div className="px-6 py-5 flex flex-col gap-1">
                        {LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                data-testid={`nav-mobile-${l.label.toLowerCase()}`}
                                className="py-3 text-sm uppercase tracking-[0.2em] text-zinc-300 hover:text-[#39FF14] font-mono-display border-b border-white/5"
                            >
                                {l.label}
                            </a>
                        ))}
                        <a
                            href="https://www.whatnot.com/s/MVLR5SbQ"
                            target="_blank"
                            rel="noreferrer"
                            data-testid="navbar-mobile-whatnot"
                            className="mt-4 flex items-center justify-center gap-2 py-3 border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black text-xs uppercase tracking-[0.25em] font-mono-display"
                        >
                            <Radio className="h-4 w-4" />
                            Watch on Whatnot
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
