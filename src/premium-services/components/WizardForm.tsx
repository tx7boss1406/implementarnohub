import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { ServiceSection } from "../types";

interface WizardFormProps {
  sections: ServiceSection[];
  currentStep: number;
  formData: Record<string, string>;
  onFieldChange: (fieldId: string, value: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onGenerate: () => void;
  isLastStep: boolean;
}

const WizardForm = ({ sections, currentStep, formData, onFieldChange, onNext, onPrev, onGenerate, isLastStep }: WizardFormProps) => {
  const section = sections[currentStep];
  if (!section) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={section.id}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        {/* Section header */}
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-foreground">{section.title}</h2>
          <p className="text-sm text-muted-foreground">{section.description}</p>
        </div>

        {/* Fields */}
        <div className="space-y-5">
          {section.fields.map((field) => (
            <div key={field.id} className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-1">
                {field.label}
                {field.required && <span className="text-primary">*</span>}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  value={formData[field.id] || ""}
                  onChange={(e) => onFieldChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  rows={4}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none text-sm"
                />
              ) : field.type === "select" ? (
                <select
                  value={formData[field.id] || ""}
                  onChange={(e) => onFieldChange(field.id, e.target.value)}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm appearance-none"
                >
                  <option value="">Selecione...</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={formData[field.id] || ""}
                  onChange={(e) => onFieldChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                />
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4">
          <button
            onClick={onPrev}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Anterior
          </button>

          {isLastStep ? (
            <button
              onClick={onGenerate}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 transition-opacity premium-glow"
            >
              <Sparkles className="w-4 h-4" /> Gerar Documento
            </button>
          ) : (
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-secondary text-foreground hover:bg-muted transition-colors"
            >
              Próximo <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default WizardForm;
