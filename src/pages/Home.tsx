import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { RoadmapBlock } from "@/components/RoadmapBlock";
import { PracticeAreas } from "@/components/PracticeAreas";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

import { LegalBotWidget } from "@/components/features/LegalBotWidget";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import { TextReveal } from "@/components/ui/TextReveal";
import { config } from "@/config";

export function Home() {
    return (
        <main className="bg-[#0F1216] text-white relative overflow-x-hidden">
            <Navbar />
            <Hero />
            <RoadmapBlock />
            <PracticeAreas />
            <Testimonials />
            <Contact />
            <Footer />

            {/* Conversion Widgets */}
            <StickyCallBar />
            <LegalBotWidget
                webhookUrl={config.chatbot.webhookUrl}
                clientId={config.landingClientId}
            />
        </main>
    );
}