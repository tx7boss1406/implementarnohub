import { motion } from "framer-motion";
import { Shield, Briefcase, Building2 } from "lucide-react";

interface StrategyLevelSelectorProps {
  value: string;
  onChange: (level: string) => void;
}

const levels = [
  { id: "basico", label: "Básica", desc: "Direto ao ponto", icon: Shield },
  { id: "profissional", label: "Profissional", desc: "Análise completa", icon: Briefcase },
  { id: "enterprise", label: "Enterprise", desc: "Nível Big 4", icon: Building2 },
];

const StrategyLevelSelector = ({ value, onChange }: StrategyLevelSelectorProps) => (
  <div className="space-y-3">
    <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Nível Estratégico</p>
    <div className="grid grid-cols-3 gap-3">
      {levels.map((l) => {
        const active = value === l.id;
        return (
          <motion.button
            key={l.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(l.id)}
            className={`relative p-4 rounded-xl border text-left transition-all ${
              active
                ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                : "border-border bg-secondary hover:border-muted-foreground/30"
            }`}
          >
            <l.icon className={`w-5 h-5 mb-2 ${active ? "text-primary" : "text-muted-foreground"}`} />
            <p className={`text-sm font-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>{l.label}</p>
            <p className="text-[11px] text-muted-foreground">{l.desc}</p>
          </motion.button>
        );
      })}
    </div>
  </div>
);

export default StrategyLevelSelector;
