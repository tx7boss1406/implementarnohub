import { useState } from "react";
import { Calculator, Loader2 } from "lucide-react";

interface ScenarioSimulatorProps {
  onSimulate: (scenario: Record<string, string>) => void;
  isLoading?: boolean;
}

const ScenarioSimulator = ({ onSimulate, isLoading }: ScenarioSimulatorProps) => {
  const [budget, setBudget] = useState("");
  const [ticket, setTicket] = useState("");
  const [conversion, setConversion] = useState("");

  const handleSimulate = () => {
    onSimulate({ budget, ticket, conversion });
  };

  return (
    <div className="space-y-4 p-5 rounded-xl border border-border bg-secondary/50">
      <div className="flex items-center gap-2">
        <Calculator className="w-4 h-4 text-primary" />
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Simulador de Cenários</p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Orçamento mensal</label>
          <input
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="R$ 5.000"
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Ticket médio</label>
          <input
            value={ticket}
            onChange={(e) => setTicket(e.target.value)}
            placeholder="R$ 200"
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Taxa de conversão</label>
          <input
            value={conversion}
            onChange={(e) => setConversion(e.target.value)}
            placeholder="3%"
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
        </div>
      </div>
      <button
        onClick={handleSimulate}
        disabled={isLoading || (!budget && !ticket && !conversion)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40"
      >
        {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Calculator className="w-3.5 h-3.5" />}
        Recalcular Projeções
      </button>
    </div>
  );
};

export default ScenarioSimulator;
