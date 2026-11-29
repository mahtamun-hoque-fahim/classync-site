import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Features } from "@/components/Features";
import { Day } from "@/components/Day";
import { Web } from "@/components/Web";
import { Install } from "@/components/Install";
import { Faq } from "@/components/Faq";
import { FinalCta, Footer } from "@/components/FinalCta";
import { ScrollFx } from "@/components/ScrollFx";
import { URLS, VERSION } from "@/lib/site";

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ClasSync",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Android 7.0+, Web",
  softwareVersion: VERSION,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "A weekly class routine for Android and the web, with a silent lock-screen alert before each class.",
  downloadUrl: URLS.download,
  codeRepository: URLS.appRepo,
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Features />
        <Day />
        <Web />
        <Install />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ScrollFx />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(software) }} />
    </>
  );
}
