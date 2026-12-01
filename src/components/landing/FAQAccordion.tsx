import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useI18n } from "@/i18n";
import { Section, Heading } from "./Section";

export function FAQAccordion() {
  const { t } = useI18n();
  return (
    <Section id="faq">
      <Heading>{t.faq.title}</Heading>
      <Accordion type="single" collapsible className="mx-auto mt-12 max-w-3xl">
        {t.faq.items.map((f, i) => (
          <AccordionItem key={i} value={`q${i}`}>
            <AccordionTrigger className="text-left text-lg font-semibold text-foreground">{f.q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
