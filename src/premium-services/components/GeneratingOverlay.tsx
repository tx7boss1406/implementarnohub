import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface GeneratingOverlayProps {
  streamText?: string;
}

const GeneratingOverlay = ({ streamText }: GeneratingOverlayProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="fixed inset-0 z-50 flex items-center justify-center"
    style={{ background: "hsla(var(--background) / 0.9)", backdropFilter: "blur(12px)" }}
  >
    <div className="text-center space-y-6 max-w-lg px-6">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      >
        <Loader2 className="w-12 h-12 text-primary mx-auto" />
      </motion.div>
      <div className="space-y-2">
        <h3 className="font-display text-xl font-bold text-foreground">Gerando seu documento com IA...</h3>
        <p className="text-sm text-muted-foreground">Analisando dados e estruturando conteúdo estratégico personalizado</p>
      </div>
      <div className="w-48 h-1 bg-secondary rounded-full overflow-hidden mx-auto">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, hsl(var(--premium-gold)), hsl(var(--premium-gradient-end)))" }}
          animate={{ width: ["0%", "30%", "60%", "85%"] }}
          transition={{ duration: 8, ease: "easeInOut" }}
        />
      </div>
      {streamText && (
        <div className="mt-4 max-h-32 overflow-hidden text-xs text-muted-foreground text-left opacity-50 leading-relaxed">
          {streamText.slice(-300)}...
        </div>
      )}
    </div>
  </motion.div>
);

export default GeneratingOverlay;
