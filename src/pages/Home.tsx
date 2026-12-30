import { useEffect } from "react";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SampleResult } from "@/components/sections/SampleResult";
import { Offer } from "@/components/sections/Offer";
import { Differentiators } from "@/components/sections/Differentiators";
import { OpenSource } from "@/components/sections/OpenSource";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  // Links such as /#sample arrive before the sections exist, so scroll once they do.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Problem />
        <HowItWorks />
        <SampleResult />
        <Offer />
        <Differentiators />
        <OpenSource />
      </main>
      <Footer />
    </div>
  );
}
