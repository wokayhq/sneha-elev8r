import type { Metadata } from "next";
import { ServiceHero } from "@/components/services/ServiceHero";
import { TrustBar } from "@/components/services/TrustBar";
import { LifecycleJourney } from "@/components/services/LifecycleJourney";
import { WhyUs } from "@/components/services/WhyUs";
import { AmcCoverage } from "@/components/services/AmcCoverage";
import { BreakdownProcess } from "@/components/services/BreakdownProcess";
import { CoverageMap } from "@/components/services/CoverageMap";
import { ProofStats } from "@/components/services/ProofStats";
import { Testimonials } from "@/components/services/Testimonials";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ServiceCta } from "@/components/services/ServiceCta";
import { faqs } from "@/lib/service-content";

export const metadata: Metadata = {
  title: "Elevator service and AMC | Sneha Elev8r",
  description:
    "Preventive maintenance, 24x7 breakdown response and annual maintenance contracts for elevators across Telangana, Andhra Pradesh and Karnataka. 4-hour on-site response for AMC customers in Hyderabad metro.",
  alternates: { canonical: "/services" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function ServicesPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <ServiceHero />
      <TrustBar />
      <LifecycleJourney />
      <WhyUs />
      <AmcCoverage />
      <BreakdownProcess />
      <CoverageMap />
      <ProofStats />
      <Testimonials />
      <ServiceFaq />
      <ServiceCta />
    </main>
  );
}
