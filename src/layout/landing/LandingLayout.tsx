import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LandingLayoutProps {
    children: React.ReactNode;
}

export default function LandingLayout({ children }: LandingLayoutProps) {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-hidden">
            <Navbar />
            {children}
            <Footer />
        </main>
    )
}
