import { useState } from "react";
import { Menu, X } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import logo from "@/assets/logo.png";

const WHATSAPP_URL = "https://wa.me/message/B455E5QUM2TYH1";

const navLinks = [
{ label: "Home", href: "#home" },
{ label: "Modelos", href: "#modelos" },
{ label: "Simulador", href: "#simulador" },
{ label: "Dúvidas", href: "#faq" },
{ label: "Quem Somos", href: "#quem-somos" },
{ label: "Contato", href: "#contato" }];


const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2">
          <img alt="Eletro Racing" className="h-14 md:h-16 w-auto" src="/lovable-uploads/b4557b3f-5cfb-4234-949e-ee12815e195e.jpg" />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
            
              {link.label}
            </a>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-whatsapp text-whatsapp-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
            
            <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
            Fale com a loja
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu">
            
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open &&
      <div className="lg:hidden bg-background border-b border-border">
          <nav className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) =>
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="text-base font-medium text-foreground/70 hover:text-primary py-2">
            
                {link.label}
              </a>
          )}
            <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden inline-flex items-center gap-2 bg-whatsapp text-whatsapp-foreground px-4 py-3 rounded-lg text-sm font-semibold justify-center">
            
              <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
              Fale com a loja
            </a>
          </nav>
        </div>
      }
    </header>);

};

export default Header;