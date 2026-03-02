import { Flame, ShieldCheck, TrendingUp, Maximize2, Palette, Target } from "lucide-react";

interface QuickAdjustButtonsProps {
  onAdjust: (tone: string) => void;
  isLoading?: boolean;
}

const adjustments = [
  { id: "agressivo", label: "Mais Agressivo", icon: Flame },
  { id: "conservador", label: "Conservador", icon: ShieldCheck },
  { id: "roi", label: "Foco em ROI", icon: TrendingUp },
  { id: "escala", label: "Foco em Escala", icon: Maximize2 },
  { id: "branding", label: "Foco em Branding", icon: Palette },
  { id: "conversao", label: "Foco em Conversão", icon: Target },
];

const QuickAdjustButtons = ({ onAdjust, isLoading }: QuickAdjustButtonsProps) => (
  <div className="space-y-3">
    <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Ajuste Rápido</p>
    <div className="flex flex-wrap gap-2">
      {adjustments.map((a) => (
        <button
          key={a.id}
          onClick={() => onAdjust(a.id)}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-border bg-secondary text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all disabled:opacity-40"
        >
          <a.icon className="w-3.5 h-3.5" />
          {a.label}
        </button>
      ))}
    </div>
  </div>
);

export default QuickAdjustButtons;
