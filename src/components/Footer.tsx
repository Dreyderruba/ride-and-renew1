import { Instagram, MapPin, Clock } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import logo from "@/assets/logo.png";

const WHATSAPP_URL = "https://wa.me/message/B455E5QUM2TYH1";

const Footer = () =>
<footer id="contato" className="bg-foreground py-16">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <img src={logo} alt="Eletro Racing" className="h-14 mb-4 brightness-0 invert" />
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Scooters elétricas e triciclos de alta qualidade para mobilidade urbana sustentável em <a href="https://maps.app.goo.gl/zwwZ9UVifeifVw138" target="_blank" rel="noopener noreferrer" className="text-primary-foreground underline hover:text-primary-foreground/80 transition-colors">Cuiabá</a> e região.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="https://www.instagram.com/eletroracing/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
              <Instagram className="w-5 h-5 text-primary-foreground" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
              <img src={whatsappIcon} alt="WhatsApp" className="w-7 h-7" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-primary-foreground mb-4">Links Úteis</h4>
          <nav className="flex flex-col gap-2">
            {[
              { label: "Home", href: "#home" },
              { label: "Modelos", href: "#modelos" },
              { label: "Simulador", href: "#simulador" },
              { label: "Dúvidas", href: "#faq" },
              { label: "Quem Somos", href: "#quem-somos" },
            ].map(({ label, href }) =>
          <a key={label} href={href} className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                {label}
              </a>
          )}
          </nav>
        </div>

        <div>
          <h4 className="font-bold text-primary-foreground mb-4">Onde estamos</h4>
          <div className="space-y-4">
            <div className="flex gap-3">
              <MapPin className="w-4 h-4 text-primary-foreground/60 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-primary-foreground/60"><a href="https://maps.app.goo.gl/zwwZ9UVifeifVw138" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 underline hover:text-primary-foreground transition-colors">Cuiabá</a> - MT</p>
            </div>
            <div className="flex gap-3">
              <Clock className="w-4 h-4 text-primary-foreground/60 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-primary-foreground/60">Seg a sex: 9h às 18h | Sáb: 9h às 12h</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center">
        <p className="text-sm text-primary-foreground/40">© 2026 Eletro Racing. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>;


export default Footer;