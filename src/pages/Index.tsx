import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 blur-[100px]"
        style={{ background: "radial-gradient(circle, hsl(var(--premium-gold)), transparent 70%)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-center space-y-8 max-w-lg px-6"
      >
        <div className="inline-flex items-center gap-2 premium-badge">
          <Crown className="w-4 h-4" />
          Premium Services Suite
        </div>

        <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight">
          <span className="text-foreground">Entregáveis</span>{" "}
          <span className="premium-gradient-text">Profissionais</span>
        </h1>

        <p className="text-muted-foreground leading-relaxed">
          Gere documentos, propostas e planos estratégicos de alto valor. 
          Tudo estruturado, editável e exportável em PDF profissional.
        </p>

        <button
          onClick={() => navigate("/premium-services")}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity premium-glow text-sm"
        >
          Acessar Serviços Premium
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
};

export default Index;
