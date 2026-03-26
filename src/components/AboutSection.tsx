import { MapPin, Clock, Phone } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const MAPS_URL = "https://maps.app.goo.gl/zwwZ9UVifeifVw138";

const CuiabaLink = ({ children }: { children?: React.ReactNode }) => (
  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80 transition-colors">
    {children || "Cuiabá"}
  </a>
);

const AboutSection = () =>
<section id="quem-somos" className="py-20">
    <div className="container">
      <AnimatedSection className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Quem Somos</h2>
      </AnimatedSection>
      <AnimatedSection className="max-w-4xl mx-auto" delay={0.15}>
        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-sm border border-border/50">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            A <strong className="text-foreground">Eletro Racing</strong> comercializa scooters elétricas e triciclos de alta qualidade,
            oferecendo soluções de mobilidade urbana sustentável para <CuiabaLink />, Várzea Grande e região.
            Nossa missão é democratizar o acesso à mobilidade elétrica com produtos confiáveis,
            atendimento humanizado e preços acessíveis.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Unidade <CuiabaLink /></h4>
                <p className="text-sm text-muted-foreground">Shopping Feirão dos Importados</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Horário de Atendimento</h4>
                <p className="text-sm text-muted-foreground">Seg a sex: 9h às 18h | Sáb: 9h às 12h</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Contato</h4>
                <p className="text-sm text-muted-foreground">(65) 99626-2059</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>;

export default AboutSection;
