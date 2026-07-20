import Navbar from "@/components/landing/Navbar/Navbar";
import Hero from "@/components/landing/Hero/Hero";
import HowItWorks from "@/components/landing/HowItWorks/HowItWorks";
import Features from "@/components/landing/Features/Features";
import WhyTrust from "@/components/landing/WhyTrust/WhyTrust";
import Pricing from "@/components/landing/Pricing";

export default function Home() {
  return (
 <main className="min-h-screen bg-[#f8faf9] text-slate-950">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <WhyTrust />
       <Pricing />
    </main>
  );
}