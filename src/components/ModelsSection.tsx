import { useState } from "react";
import { Zap, Battery, Gauge, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Lightbox from "./Lightbox";
import scooter500_1 from "@/assets/scooter-500w-1.jpg";
import scooter500_2 from "@/assets/scooter-500w-2.jpg";
import scooter500_3 from "@/assets/scooter-500w-3.jpg";
import scooter500_4 from "@/assets/scooter-500w-4.jpg";
import scooter500_5 from "@/assets/scooter-500w-5.jpg";
import scooter500_6 from "@/assets/scooter-500w-6.jpg";
import scooter1000_1 from "@/assets/scooter-1000w-1.jpg";
import scooter1000_2 from "@/assets/scooter-1000w-2.jpg";
import scooter1000_3 from "@/assets/scooter-1000w-3.jpg";
import scooter1000_4 from "@/assets/scooter-1000w-4.jpg";
import scooter1000bt_1 from "@/assets/scooter-1000w-bt-1.jpg";
import scooter1000bt_2 from "@/assets/scooter-1000w-bt-2.jpg";
import scooter1000bt_3 from "@/assets/scooter-1000w-bt-3.jpg";
import scooter1000bt_4 from "@/assets/scooter-1000w-bt-4.jpg";
import scooter1000bt_5 from "@/assets/scooter-1000w-bt-5.jpg";
import scooter1000bt_6 from "@/assets/scooter-1000w-bt-6.jpg";
import scooter1000bt_7 from "@/assets/scooter-1000w-bt-7.jpg";
import scooter1000bt_8 from "@/assets/scooter-1000w-bt-8.jpg";

import scooter1000bau_1 from "@/assets/scooter-1000w-bau-1.jpg";
import scooter1000bau_2 from "@/assets/scooter-1000w-bau-2.jpg";
import scooter1000bau_3 from "@/assets/scooter-1000w-bau-3.jpg";
import scooter1000bau_4 from "@/assets/scooter-1000w-bau-4.jpg";
import scooter1000bau_5 from "@/assets/scooter-1000w-bau-5.jpg";
import scooter1000bau_6 from "@/assets/scooter-1000w-bau-6.jpg";
import scooter1000bau_7 from "@/assets/scooter-1000w-bau-7.jpg";
import scooter1000custom_1 from "@/assets/scooter-1000w-custom-1.jpg";
import scooter1000custom_2 from "@/assets/scooter-1000w-custom-2.jpg";
import scooter1000custom_3 from "@/assets/scooter-1000w-custom-3.jpg";
import scooter1000custom_4 from "@/assets/scooter-1000w-custom-4.jpg";
import scooter1000custom_5 from "@/assets/scooter-1000w-custom-5.jpg";
import scooter1000custom_6 from "@/assets/scooter-1000w-custom-6.jpg";
import scooter1000custom_7 from "@/assets/scooter-1000w-custom-7.jpg";
import triciclo800_1 from "@/assets/triciclo-800w-1.jpg";
import triciclo800_2 from "@/assets/triciclo-800w-2.jpg";
import triciclo800_3 from "@/assets/triciclo-800w-3.jpg";
import triciclo800_4 from "@/assets/triciclo-800w-4.jpg";
import triciclo800_5 from "@/assets/triciclo-800w-5.jpg";

const WHATSAPP_URL = "https://wa.me/message/B455E5QUM2TYH1";

const models = [
{
  name: "Scooter Elétrica 500W c/ Cestinha",
  images: [scooter500_6, scooter500_1, scooter500_2, scooter500_3, scooter500_4, scooter500_5],
  highlights: [
  { icon: ShieldCheck, text: "Não precisa CNH e placa" },
  { icon: Battery, text: "Bateria lítio removível 48V" },
  { icon: Gauge, text: "20 a 30 km por recarga" },
  { icon: Zap, text: "Suporte técnico e garantia" }],

  desc: "Ideal para trajetos curtos do dia a dia. Econômica, prática e com cestinha frontal."
},
{
  name: "Scooter Elétrica 1000W c/ Cestinha",
  images: [scooter1000_4, scooter1000_1, scooter1000_3, scooter1000_2],
  highlights: [
  { icon: ShieldCheck, text: "Não precisa CNH e placa" },
  { icon: Battery, text: "Bateria lítio removível 48V" },
  { icon: Gauge, text: "20 a 30 km por recarga" },
  { icon: Zap, text: "Suporte técnico e garantia" }],

  desc: "Potência extra para distâncias maiores. Perfeita para o trabalho e lazer, sem precisar de habilitação."
},
{
  name: "Scooter Elétrica 1000W c/ Som Bluetooth",
  images: [scooter1000bt_7, scooter1000bt_1, scooter1000bt_2, scooter1000bt_3, scooter1000bt_4, scooter1000bt_5, scooter1000bt_6, scooter1000bt_8],
  highlights: [
  { icon: ShieldCheck, text: "Não precisa CNH e placa" },
  { icon: Battery, text: "Bateria lítio removível 60V" },
  { icon: Gauge, text: "50 a 60 km por recarga" },
  { icon: Zap, text: "Suporte técnico e garantia" }],

  desc: "Toda a potência com estilo. Bateria de maior autonomia e som Bluetooth integrado para curtir suas músicas na cidade."
},
{
  name: "Scooter Elétrica 1000W c/ Baú",
  images: [scooter1000bau_7, scooter1000bau_1, scooter1000bau_2, scooter1000bau_3, scooter1000bau_4, scooter1000bau_5, scooter1000bau_6],
  highlights: [
  { icon: ShieldCheck, text: "Não precisa CNH e placa" },
  { icon: Battery, text: "Bateria lítio removível 60V" },
  { icon: Gauge, text: "50 a 60 km por recarga" },
  { icon: Zap, text: "Chega a 32 km/h" }],

  desc: "Potência e espaço com baú traseiro. Ideal para quem precisa de praticidade no dia a dia."
},
{
  name: "Scooter Elétrica 1000W Custom",
  images: [scooter1000custom_7, scooter1000custom_1, scooter1000custom_2, scooter1000custom_3, scooter1000custom_4, scooter1000custom_5, scooter1000custom_6],
  highlights: [
  { icon: ShieldCheck, text: "Não precisa CNH e placa" },
  { icon: Battery, text: "Bateria lítio removível 60V" },
  { icon: Gauge, text: "50 a 60 km por recarga" },
  { icon: Zap, text: "Chega a 32 km/h" }],

  desc: "Design exclusivo e personalizado. Potência e estilo para quem quer se destacar nas ruas."
},
{
  name: "Triciclo Elétrico 800W c/ Baú",
  images: [triciclo800_5, triciclo800_1, triciclo800_2, triciclo800_3, triciclo800_4],
  highlights: [
  { icon: ShieldCheck, text: "Não precisa CNH e placa" },
  { icon: Battery, text: "Bateria lítio removível 60V" },
  { icon: Gauge, text: "40 a 50 km por recarga" },
  { icon: Zap, text: "Suporte técnico e garantia" }],

  desc: "Estabilidade e conforto com três rodas. Ideal para quem busca segurança e praticidade no dia a dia."
}];


const ImageCarousel = ({
  images,
  name,
  onImageClick,
  compact





}: {images: string[];name: string;onImageClick: (index: number) => void;compact?: boolean;}) => {
  const [current, setCurrent] = useState(0);

  if (images.length === 1) {
    return (
      <motion.img
        src={images[0]}
        alt={name}
        className={`w-full h-full object-contain ${compact ? "p-1" : "p-4"} cursor-zoom-in`}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
        onClick={() => onImageClick(0)} />);


  }

  return (
    <div className="relative w-full h-full group">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt={`${name} - foto ${current + 1}`}
          className={`w-full h-full object-contain ${compact ? "p-1" : "p-4"} absolute inset-0 cursor-zoom-in z-0`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => onImageClick(current)} />
        
      </AnimatePresence>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((p) => (p - 1 + images.length) % images.length);
        }}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm rounded-full p-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shadow-md"
        aria-label="Foto anterior">
        
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((p) => (p + 1) % images.length);
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm rounded-full p-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shadow-md"
        aria-label="Próxima foto">
        
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) =>
        <button
          key={i}
          onClick={(e) => {
            e.stopPropagation();
            setCurrent(i);
          }}
          className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-primary w-4" : "bg-background/70"}`}
          aria-label={`Foto ${i + 1}`} />

        )}
      </div>
    </div>);

};

const ModelsSection = () => {
  const [lightbox, setLightbox] = useState<{modelIndex: number;imageIndex: number;} | null>(null);

  const openLightbox = (modelIndex: number, imageIndex: number) => {
    setLightbox({ modelIndex, imageIndex });
  };

  return (
    <section id="modelos" className="py-20">
      <div className="container">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Nossos Modelos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Modelos Mais Vendidos
          </h2>
        </AnimatedSection>

        <div className="space-y-16">
          {models.map((model, i) =>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-border/50">
            
              <div className="grid md:grid-cols-2 gap-0">
                <div className={`${model.name.includes("Custom") ? "aspect-square" : "aspect-[4/3]"} overflow-hidden relative bg-muted/30 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <ImageCarousel
                  images={model.images}
                  name={model.name}
                  onImageClick={(imgIndex) => openLightbox(i, imgIndex)}
                  compact={model.name.includes("Custom")} />
                
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{model.name}</h3>
                  <p className="text-muted-foreground mb-6">{model.desc}</p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {model.highlights.map((h, j) =>
                  <span key={j} className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium">
                        <h.icon className="w-4 h-4" /> {h.text}
                      </span>
                  )}
                  </div>
                  <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-whatsapp text-whatsapp-foreground px-6 py-3 rounded-lg font-semibold hover:scale-105 active:scale-95 transition-transform self-start">
                  
                    <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" /> Quero no WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {lightbox &&
      <Lightbox
        images={models[lightbox.modelIndex].images}
        currentIndex={lightbox.imageIndex}
        isOpen={true}
        onClose={() => setLightbox(null)}
        onNavigate={(index) => setLightbox({ ...lightbox, imageIndex: index })}
        alt={models[lightbox.modelIndex].name} />

      }
    </section>);

};

export default ModelsSection;