import { createFileRoute } from "@tanstack/react-router";
import { PrefsProvider } from "@/hooks/use-app-prefs";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Work } from "@/components/site/Work";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adam Carter — Independent Design Studio" },
      {
        name: "description",
        content:
          "Adam Carter is an independent design director crafting brand identities and digital products for ambitious founders.",
      },
      { property: "og:title", content: "Adam Carter — Independent Design Studio" },
      {
        property: "og:description",
        content: "Brand identity, product design, and art direction with quiet confidence.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PrefsProvider>
      <Page />
    </PrefsProvider>
  );
}

function Page() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
