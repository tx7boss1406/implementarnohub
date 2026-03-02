import { motion } from "framer-motion";
import { Crown, Sparkles, Zap } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { premiumServices } from "../data/services";

const PremiumServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero header */}
      <div className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, hsl(var(--premium-gold)), transparent 70%)" }}
        />

        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-12 lg:pt-24 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6 max-w-3xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 premium-badge text-sm"
            >
              <Crown className="w-4 h-4" />
              Serviços de Alto Valor
            </motion.div>

            <h1 className="font-display text-4xl lg:text-6xl font-bold leading-tight">
              <span className="text-foreground">Premium</span>{" "}
              <span className="premium-gradient-text">Services</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Gere entregáveis profissionais reais. Propostas, planos, diagnósticos e documentos 
              que seus clientes esperam de uma agência de alto nível.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 pt-4">
              {[
                { icon: Sparkles, label: "10 Serviços", sublabel: "Premium" },
                { icon: Zap, label: "PDF Export", sublabel: "Profissional" },
                { icon: Crown, label: "Alto Valor", sublabel: "Percebido" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-2 text-sm"
                >
                  <stat.icon className="w-4 h-4 text-primary" />
                  <div className="text-left">
                    <p className="font-semibold text-foreground">{stat.label}</p>
                    <p className="text-xs text-muted-foreground">{stat.sublabel}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="premium-divider max-w-5xl mx-auto" />
      </div>

      {/* Services grid */}
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {premiumServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PremiumServicesPage;
