import { motion } from "framer-motion";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const WHATSAPP_URL = "https://wa.me/message/B455E5QUM2TYH1";

const WhatsAppFloat = () => (
  <motion.a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
    aria-label="WhatsApp"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
    whileHover={{ scale: 1.15 }}
    whileTap={{ scale: 0.9 }}
  >
    <img src={whatsappIcon} alt="WhatsApp" className="w-14 h-14" />
  </motion.a>
);

export default WhatsAppFloat;
