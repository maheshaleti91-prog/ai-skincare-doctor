import Navbar from "../components/landing/Navbar/Navbar";
import Hero from "../components/landing/Hero/Hero";
import Features from "../components/landing/Features/Features";
import HowItWorks from "../components/landing/HowItWorks/HowItWorks";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-slate-950">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
    </main>
  );
}