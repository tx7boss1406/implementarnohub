import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, FileText, Loader2 } from "lucide-react";
import { premiumServices } from "../data/services";
import ProgressBar from "../components/ProgressBar";
import WizardForm from "../components/WizardForm";
import DocumentPreview from "../components/DocumentPreview";
import GeneratingOverlay from "../components/GeneratingOverlay";
import StrategyLevelSelector from "../components/StrategyLevelSelector";
import QuickAdjustButtons from "../components/QuickAdjustButtons";
import ScenarioSimulator from "../components/ScenarioSimulator";
import { useStreamGeneration } from "../hooks/useStreamGeneration";

const ServiceDetailPage = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const service = premiumServices.find((s) => s.id === serviceId);

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [level, setLevel] = useState("profissional");

  const { isGenerating, streamText, sections: generatedDoc, generate, editSectionAI, updateSection, cancel } = useStreamGeneration();

  const handleFieldChange = useCallback((fieldId: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  }, []);

  const handleGenerate = useCallback(() => {
    if (!service) return;
    generate({
      formData,
      serviceId: service.id,
      serviceTitle: service.title,
      documentSections: service.documentSections,
      level,
    });
  }, [service, formData, level, generate]);

  const handleQuickAdjust = useCallback((tone: string) => {
    if (!service) return;
    generate({
      formData,
      serviceId: service.id,
      serviceTitle: service.title,
      documentSections: service.documentSections,
      level,
      tone,
    });
  }, [service, formData, level, generate]);

  const handleSimulate = useCallback((scenario: Record<string, string>) => {
    if (!service) return;
    const enrichedData = {
      ...formData,
      simulacao_orcamento: scenario.budget,
      simulacao_ticket: scenario.ticket,
      simulacao_conversao: scenario.conversion,
    };
    generate({
      formData: enrichedData,
      serviceId: service.id,
      serviceTitle: service.title,
      documentSections: service.documentSections,
      level,
    });
  }, [service, formData, level, generate]);

  const handleImproveSection = useCallback(async (sectionTitle: string, instruction: string) => {
    if (!service) return "";
    return editSectionAI({
      formData,
      serviceId: service.id,
      serviceTitle: service.title,
      editSection: sectionTitle,
      editInstruction: instruction,
    });
  }, [service, formData, editSectionAI]);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Serviço não encontrado</p>
          <button onClick={() => navigate("/premium-services")} className="text-primary hover:underline text-sm">
            Voltar aos serviços
          </button>
        </div>
      </div>
    );
  }

  const totalSteps = service.sections.length;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="min-h-screen bg-background">
      {isGenerating && !generatedDoc && <GeneratingOverlay streamText={streamText} />}

      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => {
              if (isGenerating) { cancel(); return; }
              if (generatedDoc) { window.location.reload(); return; }
              navigate("/premium-services");
            }}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {isGenerating ? "Cancelar" : generatedDoc ? "Novo documento" : "Voltar"}
          </button>
          <div className="premium-divider flex-1" />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">{service.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 lg:py-12">
        {!generatedDoc ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-10"
          >
            {/* Service info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{service.icon}</span>
                <div>
                  <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">{service.title}</h1>
                  <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                </div>
              </div>
            </div>

            {/* Strategy Level */}
            <StrategyLevelSelector value={level} onChange={setLevel} />

            {/* Progress */}
            <ProgressBar
              currentStep={currentStep}
              totalSteps={totalSteps}
              labels={service.sections.map((s) => s.title)}
            />

            {/* Form */}
            <div className="premium-card p-6 lg:p-10 rounded-2xl">
              <WizardForm
                sections={service.sections}
                currentStep={currentStep}
                formData={formData}
                onFieldChange={handleFieldChange}
                onNext={() => setCurrentStep((s) => Math.min(s + 1, totalSteps - 1))}
                onPrev={() => setCurrentStep((s) => Math.max(s - 1, 0))}
                onGenerate={handleGenerate}
                isLastStep={isLastStep}
              />
            </div>

            {/* Document sections preview */}
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Seções do documento</p>
              <div className="flex flex-wrap gap-2">
                {service.documentSections.map((s) => (
                  <span key={s} className="text-xs px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground border border-border">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {/* Quick adjust + simulator */}
            <div className="space-y-6">
              <QuickAdjustButtons onAdjust={handleQuickAdjust} isLoading={isGenerating} />
              <ScenarioSimulator onSimulate={handleSimulate} isLoading={isGenerating} />
            </div>

            <DocumentPreview
              title={service.title}
              subtitle={service.subtitle}
              clientName={formData["nome_empresa"] || formData["nome_cliente"] || formData["nome_negocio"] || formData["nome_marca"] || formData["nome_loja"] || formData["nome_perfil"] || formData["nome_contratante"] || formData["nome"] || ""}
              date={new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
              sections={generatedDoc}
              onUpdateSection={updateSection}
              onImproveSection={handleImproveSection}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceDetailPage;
