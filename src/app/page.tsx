"use client";

import FloatingHearts from "@/components/FloatingHearts";
import Hero from "@/components/Hero";
import Gratitude from "@/components/Gratitude";
import LoveLetter from "@/components/LoveLetter";
import PromiseSection from "@/components/PromiseSection";
import Forgiveness from "@/components/Forgiveness";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <FloatingHearts />
      <Hero />
      <Gratitude />
      <LoveLetter />
      <PromiseSection />
      <Forgiveness />
      <Footer />
    </main>
  );
}
