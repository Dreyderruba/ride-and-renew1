import { Star } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    name: "Carlos Silva",
    location: "Cuiabá-MT",
    rating: 5,
    text: "Comprei a Scooter 1000W e estou economizando mais de R$400 por mês com combustível. Melhor investimento que fiz!",
    vehicle: "Scooter 1000W",
    initials: "CS",
  },
  {
    name: "Ana Paula Santos",
    location: "Várzea Grande-MT",
    rating: 5,
    text: "O triciclo com baú é perfeito para minhas entregas. Silencioso, econômico e não precisa de CNH. Recomendo demais!",
    vehicle: "Triciclo 800W",
    initials: "AP",
  },
  {
    name: "Roberto Oliveira",
    location: "Campo Verde-MT",
    rating: 5,
    text: "Uso a scooter 500W para ir ao trabalho todo dia. Carregar a bateria custa quase nada e o suporte técnico é excelente.",
    vehicle: "Scooter 500W",
    initials: "RO",
  },
  {
    name: "Fernanda Lima",
    location: "Diamantino-MT",
    rating: 5,
    text: "A scooter com bluetooth é incrível! Som potente, bateria que dura bastante e o design é lindo. Chego em qualquer lugar com estilo.",
    vehicle: "Scooter 1000W",
    initials: "FL",
  },
];

const TestimonialsSection = () => (
  <section id="depoimentos" className="py-20 bg-surface">
    <div className="container">
      <AnimatedSection>
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Star className="w-4 h-4" /> Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            O que nossos <span className="text-gradient">clientes</span> dizem
          </h2>
        </div>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-card rounded-2xl shadow-md p-6 flex flex-col hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-lg">
                {t.initials}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            </div>

            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>

            <p className="text-sm text-muted-foreground flex-1 leading-relaxed">"{t.text}"</p>

            <span className="mt-4 inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full self-start">
              {t.vehicle}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
