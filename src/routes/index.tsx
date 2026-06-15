import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FlagshipProduct } from "@/components/site/FlagshipProduct";
import { Services } from "@/components/site/Services";
import { Products } from "@/components/site/Products";
import { AayuCloud } from "@/components/site/AayuCloud";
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
          "Aayu Technologies | Enterprise Software, Healthcare Platforms & Cloud Infrastructure",
      },
      {
        name: "description",
        content:
          "Aayu Technologies builds enterprise-grade healthcare platforms, cloud infrastructure, SaaS products, automation systems, and digital ventures designed to scale globally.",
      },
      {
        name: "keywords",
        content:
          "enterprise software, healthcare software, hospital management system, cloud infrastructure, SaaS development, AI automation, technology company Nepal, enterprise technology, software engineering, digital transformation",
      },
      {
        property: "og:title",
        content: "Aayu Technologies | Engineering Systems That Scale Globally",
      },
      {
        property: "og:description",
        content:
          "Enterprise-grade healthcare platforms, cloud infrastructure, automation, and digital ventures engineered to scale globally.",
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
        <Services />
        <Products />
        <AayuCloud />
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
