import { Globe, MessageCircle, Store, FileText, CreditCard, Truck } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const steps = [
  { icon: Globe, title: "Navegue pelo site", desc: "Conheça nossos modelos e encontre o ideal para você." },
  { icon: MessageCircle, title: "Contate pelo WhatsApp", desc: "Tire dúvidas e conheça os nossos modelos disponíveis " },
  { icon: Store, title: "Visite a loja", desc: "Venha conhecer pessoalmente para mais detalhes" },
  { icon: FileText, title: "Assine contrato", desc: "Formalize a compra com segurança e transparência." },
  { icon: CreditCard, title: "Realize pagamento", desc: "Escolha a forma de pagamento que preferir." },
  { icon: Truck, title: "Escolha a entrega", desc: "Receba sua scooter no conforto da sua casa." },
];

const HowToBuySection = () => (
  <section className="py-20 bg-surface">
    <div className="container">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Como Comprar</h2>
      </AnimatedSection>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-4 p-6 bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
              <span className="text-secondary font-bold text-lg">{i + 1}</span>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowToBuySection;
