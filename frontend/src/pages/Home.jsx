import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LiveStream from "@/components/LiveStream";
import CardShowcase from "@/components/CardShowcase";
import Gameplay from "@/components/Gameplay";
import News from "@/components/News";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { api } from "@/lib/api";

export default function Home() {
    const [company, setCompany] = useState(null);
    const [cards, setCards] = useState([]);
    const [streams, setStreams] = useState([]);
    const [news, setNews] = useState([]);
    const [gameplay, setGameplay] = useState([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const [c, ca, s, n, g] = await Promise.all([
                    api.getCompany(),
                    api.getCards(),
                    api.getStreams(),
                    api.getNews(),
                    api.getGameplay(),
                ]);
                if (!mounted) return;
                setCompany(c);
                setCards(ca);
                setStreams(s);
                setNews(n);
                setGameplay(g);
                setLoaded(true);
            } catch (e) {
                console.error("Failed to load content", e);
                toast.error("Comms link unstable. Retrying…");
            }
        })();
        return () => {
            mounted = false;
        };
    }, []);

    const isLive = streams.some((s) => s.is_live);

    return (
        <div data-testid="home-page" className="relative">
            <Navbar isLive={isLive} />
            <Hero isLive={isLive} />
            <LiveStream streams={streams} />
            <CardShowcase cards={cards} />
            <Gameplay steps={gameplay} />
            <News posts={news} />
            <About company={company} />
            <Footer company={company} />
            {!loaded && (
                <div
                    data-testid="loading-indicator"
                    className="fixed bottom-4 left-4 z-40 text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500 flicker"
                >
                    // syncing battlenet…
                </div>
            )}
        </div>
    );
}
