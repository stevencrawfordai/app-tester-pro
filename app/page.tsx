import { Hero } from "@/components/marketing/Hero";
import { ServiceHighlights } from "@/components/marketing/ServiceHighlights";
import { CommonProblems } from "@/components/marketing/CommonProblems";
import { FaqSection } from "@/components/marketing/FaqSection";
import { getServices, getPrimaryService } from "@/config/services";

export default function HomePage() {
  const services = getServices();
  const primary = getPrimaryService();

  return (
    <>
      <Hero eyebrow="San Diego County" />
      <ServiceHighlights services={services} />
      {primary && <CommonProblems problems={primary.commonProblems} />}
      {primary && <FaqSection faqs={primary.faqs} />}
    </>
  );
}
