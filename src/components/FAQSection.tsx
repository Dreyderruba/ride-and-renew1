import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  {
    q: "Como funciona uma scooter elétrica?",
    a: "A scooter elétrica funciona com um motor elétrico alimentado por bateria recarregável. Basta carregar na tomada comum (110V/220V), ligar a chave e acelerar. É simples como andar de bicicleta!",
  },
  {
    q: "Quais as vantagens de ter um veículo elétrico?",
    a: "Economia de até 95% em combustível, baixo custo de manutenção, zero emissão de poluentes, silencioso, prático para o dia a dia urbano e não precisa de habilitação para modelos com motor até 1000w e que atingem 32 km/h, segundo Resolução do CONTRAN 996/2023",
  },
  {
    q: "Precisam de emplacamento?",
    a: "Scooters elétricas da categoria autopropelido não precisam de habilitação CNH nem placa quando possuem motor de até 1000w e atingem 32 km/h. Acima disso, é necessário CNH e emplacamento, segundo Resolução do CONTRAN 996/2023",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Aceitamos PIX, transferência bancária, cartão de crédito e financiamento pelo Banco do Brasil",
  },
  {
    q: "Como funciona o frete e prazos de entrega?",
    a: "Realizamos entregas para Cuiabá e Várzea Grande. Para outras regiões, consulte condições e valores com nossa equipe via WhatsApp.",
  },
];

const FAQSection = () => (
  <section id="faq" className="py-20">
    <div className="container max-w-3xl">
      <AnimatedSection className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Dúvidas Frequentes</h2>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border/50 rounded-xl px-6 overflow-hidden">
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FAQSection;
