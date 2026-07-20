import Navbar from "@/components/landing/Navbar/Navbar";
import Hero from "@/components/landing/Hero/Hero";
import HowItWorks from "@/components/landing/HowItWorks/HowItWorks";
import Features from "@/components/landing/Features/Features";
import WhyTrust from "@/components/landing/WhyTrust/WhyTrust";
import Pricing from "@/components/landing/Pricing/Pricing";
import FAQ from "@/components/landing/FAQ/FAQ";
import CTA from "@/components/landing/CTA/CTA";
import Footer from "@/components/landing/Footer/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-slate-950">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <WhyTrust />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}