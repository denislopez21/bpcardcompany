import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Home from "@/pages/Home";

function App() {
    useEffect(() => {
        const strip = () => {
            const el = document.getElementById("emergent-badge");
            if (el && el.parentNode) el.parentNode.removeChild(el);
        };
        strip();
        const id = setInterval(strip, 500);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="App" data-testid="app-root">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </BrowserRouter>
            <Toaster theme="dark" position="bottom-right" />
        </div>
    );
}

export default App;
