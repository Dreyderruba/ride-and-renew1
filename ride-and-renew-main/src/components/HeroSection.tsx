import { Calculator } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-scooter.jpg";

const WHATSAPP_URL = "https://wa.me/message/B455E5QUM2TYH1";

const HeroSection = () =>
<section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <motion.img
      src={heroImg}
      alt="Scooter elétrica em ação na cidade"
      className="w-full h-full object-cover"
      initial={{ scale: 1.15 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
    
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/50 to-transparent" />
    </div>
    <div className="container relative z-10 py-20 md:py-32">
      <div className="max-w-2xl">
        <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
        
          Scooters Elétricas  que Economizam Seu Tempo e Dinheiro
        </motion.h1>
        <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-lg md:text-xl text-primary-foreground/80 mb-8">
        
          Mobilidade sustentável para seu dia a dia — Simule sua economia agora!
        </motion.p>
        <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col sm:flex-row gap-4">
        
          <a
          href="#simulador"
          className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-bold hover:scale-105 active:scale-95 transition-transform">
          
            <Calculator className="w-5 h-5" />
            Simular Economia
          </a>
          <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-whatsapp text-whatsapp-foreground px-8 py-4 rounded-lg text-lg font-bold hover:scale-105 active:scale-95 transition-transform">
          
            <img src={whatsappIcon} alt="WhatsApp" className="w-7 h-7" />
            Fale no WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  </section>;


export default HeroSection;