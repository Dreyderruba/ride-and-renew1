import { DollarSign, Wrench, MapPin, Leaf } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const benefits = [
  { icon: DollarSign, title: "Economia Real", desc: "Gaste até 95% menos comparado à gasolina. Carregue em casa por centavos." },
  { icon: Wrench, title: "Baixo Custo de Manutenção", desc: "Sem óleo, filtros ou peças caras. Manutenção simples e acessível." },
  { icon: MapPin, title: "Mobilidade Prática", desc: "Sem trânsito, sem estacionamento caro. Chegue rápido e com praticidade." },
  { icon: Leaf, title: "Sustentabilidade", desc: "Zero emissão de CO₂. Contribua para um futuro mais limpo e verde." },
];

const BenefitsSection = () => (
  <section className="py-20 bg-surface">
    <div className="container">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Por que Escolher <span className="text-gradient">Scooter Elétrica</span>?
        </h2>
      </AnimatedSection>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, transition: { duration: 0.25 } }}
            className="text-center p-8 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-border/50"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
              <b.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-3">{b.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
