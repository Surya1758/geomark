import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import FloatingDashboard from "@/components/landing/FloatingDashboard";
import Benefits from "@/components/landing/Benefits";
import Features from "@/components/landing/Features";
import Integrations from "@/components/landing/Integrations";
import Analytics from "@/components/landing/Analytics";
import Testimonials from "@/components/landing/Testimonials";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: "var(--landing-bg)" }}>
      <Header />
      <main className="flex-1">
        <Hero />
        <FloatingDashboard />
        <Benefits />
        <Features />
        <Integrations />
        <Analytics />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
