import { useState } from "react";
import { Calculator, ArrowRight, RotateCcw } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_URL = "https://wa.me/message/B455E5QUM2TYH1";

const QuizSimulator = () => {
  const [step, setStep] = useState(0);
  const [kmDia, setKmDia] = useState("");
  const [diasSemana, setDiasSemana] = useState("");
  const [resultado, setResultado] = useState<null | { custoDiario: number; custoMensal: number }>(null);

  const calcular = () => {
    const km = parseFloat(kmDia) || 0;
    const dias = parseInt(diasSemana) || 0;
    const recargasPorDia = km / 45;
    const custoDiario = recargasPorDia * 1.75;
    const custoMensal = custoDiario * dias * 4.3;
    setResultado({ custoDiario, custoMensal });
    setStep(2);
  };

  const resetar = () => {
    setKmDia("");
    setDiasSemana("");
    setResultado(null);
    setStep(0);
  };

  const canAdvanceStep0 = kmDia && parseFloat(kmDia) > 0;
  const canAdvanceStep1 = diasSemana && parseInt(diasSemana) > 0 && parseInt(diasSemana) <= 7;

  return (
    <section id="simulador" className="py-20 bg-surface">
      <div className="container max-w-2xl">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Calculator className="w-4 h-4" /> Simulador de Economia
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Descubra quanto você pode <span className="text-gradient">economizar</span>
          </h2>
        </div>

        {step < 2 && (
          <div className="flex justify-center gap-2 mb-6">
            {[0, 1].map((i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        )}

        <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <label className="block">
                  <span className="text-sm font-semibold text-foreground mb-2 block">
                    Quantos km você roda por dia?
                  </span>
                  <input
                    type="number"
                    placeholder="Ex: 20"
                    value={kmDia}
                    onChange={(e) => setKmDia(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-lg focus:ring-2 focus:ring-ring outline-none"
                  />
                </label>
                <button
                  onClick={() => setStep(1)}
                  disabled={!canAdvanceStep0}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity"
                >
                  Próximo <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <label className="block">
                  <span className="text-sm font-semibold text-foreground mb-2 block">
                    Quantos dias por semana você utiliza seu veículo?
                  </span>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    placeholder="Ex: 5"
                    value={diasSemana}
                    onChange={(e) => setDiasSemana(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-lg focus:ring-2 focus:ring-ring outline-none"
                  />
                </label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(0)}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-border text-foreground py-3 rounded-lg font-semibold hover:bg-muted transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={calcular}
                    disabled={!canAdvanceStep1}
                    className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity"
                  >
                    <Calculator className="w-4 h-4" /> Calcular economia
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && resultado && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center space-y-6"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                  <Calculator className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Rodando {parseFloat(kmDia).toFixed(0)} km/dia, {diasSemana}x por semana:
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-accent rounded-xl p-6">
                    <p className="text-sm text-muted-foreground font-medium mb-1">Custo diário estimado</p>
                    <p className="text-3xl font-bold text-primary">
                      R$ {resultado.custoDiario.toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-accent rounded-xl p-6">
                    <p className="text-sm text-muted-foreground font-medium mb-1">Custo mensal estimado</p>
                    <p className="text-3xl font-bold text-primary">
                      R$ {resultado.custoMensal.toFixed(2)}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  Baseado em R$ 1,75 por recarga (autonomia média de 45 km por recarga).
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-whatsapp text-whatsapp-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" /> Quero economizar agora!
                  </a>
                  <button
                    onClick={resetar}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-border text-foreground py-3 rounded-lg font-semibold hover:bg-muted transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" /> Refazer simulação
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default QuizSimulator;
