import { motion } from "framer-motion";
import { ArrowRight, Crown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PremiumService } from "../types";

interface ServiceCardProps {
  service: PremiumService;
  index: number;
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={() => navigate(`/premium-services/${service.id}`)}
      className="group premium-card premium-card-hover cursor-pointer p-6 lg:p-8 flex flex-col gap-5 relative overflow-hidden"
    >
      {/* Gradient bg overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col gap-5 h-full">
        {/* Header */}
        <div className="flex items-start justify-between">
          <span className="text-4xl">{service.icon}</span>
          {service.tag && (
            <span className="premium-badge">
              <Crown className="w-3 h-3" />
              {service.tag}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="font-display text-xl font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Sections preview */}
        <div className="flex flex-wrap gap-1.5">
          {service.documentSections.slice(0, 4).map((section) => (
            <span key={section} className="text-[11px] px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground">
              {section}
            </span>
          ))}
          {service.documentSections.length > 4 && (
            <span className="text-[11px] px-2 py-0.5 rounded-md bg-secondary text-muted-foreground">
              +{service.documentSections.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary transition-colors pt-2 border-t border-border">
          <span className="font-medium">Gerar documento</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
