import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useI18n } from "@/i18n";
import { useCapture } from "@/lib/analytics";
import { Section, Heading } from "./Section";

export function FAQAccordion() {
  const { t } = useI18n();
  const capture = useCapture();
  return (
    <Section id="faq">
      <Heading>{t.faq.title}</Heading>
      <Accordion
        type="single"
        collapsible
        className="mx-auto mt-12 max-w-3xl"
        onValueChange={(value) => {
          if (value) capture("faq_question_opened", { question_index: Number(value.slice(1)) });
        }}
      >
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
