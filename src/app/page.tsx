import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { FrequentCases } from "@/components/FrequentCases";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Services } from "@/components/Services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <FrequentCases />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <JsonLd
        data={[
          faqPageSchema(),
          breadcrumbSchema([{ name: "Inicio", path: "/" }]),
        ]}
      />
    </>
  );
}
