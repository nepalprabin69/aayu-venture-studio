import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FlagshipProduct } from "@/components/site/FlagshipProduct";
import { LiveDemo } from "@/components/site/LiveDemo";
import { Services } from "@/components/site/Services";
import { Products } from "@/components/site/Products";
import { GlobalDelivery } from "@/components/site/GlobalDelivery";
import { WhyAayu } from "@/components/site/WhyAayu";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";
import { Process } from "@/components/site/Process";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Aayu Technologies | Hospital Software, Fintech & Engineering Services",
      },
      {
        name: "description",
        content:
          "Aayu Technologies builds hospital management software, fintech payment products, delivery infrastructure, and games, and delivers outsourced engineering for international clients.",
      },
      {
        name: "keywords",
        content:
          "hospital management system, HMS, dynamic QR sound box, fintech Nepal, game development, software outsourcing, Nepal software company",
      },
      {
        property: "og:title",
        content: "Aayu Technologies | Hospital Software, Fintech & Engineering Services",
      },
      {
        property: "og:description",
        content:
          "Aayu Technologies builds hospital management software, fintech payment products, delivery infrastructure, and games, and delivers outsourced engineering for international clients.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aayu Technologies | Hospital Software, Fintech & Engineering Services" },
      {
        name: "twitter:description",
        content: "Aayu Technologies builds hospital management software, fintech payment products, delivery infrastructure, and games, and delivers outsourced engineering for international clients.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <FlagshipProduct />
        <LiveDemo />
        <Services />
        <Products />
        <GlobalDelivery />
        <WhyAayu />
        <About />
        <Team />
        <Process />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
