import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CardShowcase from "@/components/CardShowcase";
import Gameplay from "@/components/Gameplay";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { api } from "@/lib/api";

export default function Home() {
    const [company, setCompany] = useState(null);
    const [cards, setCards] = useState([]);
    const [gameplay, setGameplay] = useState([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const [c, ca, g] = await Promise.all([
                    api.getCompany(),
                    api.getCards(),
                    api.getGameplay(),
                ]);
                if (!mounted) return;
                setCompany(c);
                setCards(ca);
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

    return (
        <div data-testid="home-page" className="relative">
            <Navbar />
            <Hero />
            <CardShowcase cards={cards} />
            <Gameplay steps={gameplay} />
            <About company={company} />
            <Footer company={company} />
            {!loaded && (
                <div
                    data-testid="loading-indicator"
                    className="fixed bottom-4 left-4 z-40 text-[10px] font-mono-display tracking-[0.3em] uppercase text-zinc-500"
                >
                    // syncing…
                </div>
            )}
        </div>
    );
}
