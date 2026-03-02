import { motion } from "framer-motion";
import { Copy, Download, FileText } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import SectionBlock from "./SectionBlock";

interface DocumentSection {
  title: string;
  content: string;
}

interface DocumentPreviewProps {
  title: string;
  subtitle?: string;
  clientName?: string;
  date: string;
  sections: DocumentSection[];
  brandName?: string;
  onUpdateSection?: (index: number, content: string) => void;
  onImproveSection?: (sectionTitle: string, instruction: string) => Promise<string>;
}

const DocumentPreview = ({ title, subtitle, clientName, date, sections, brandName, onUpdateSection, onImproveSection }: DocumentPreviewProps) => {
  const docRef = useRef<HTMLDivElement>(null);
  const [improvingIndex, setImprovingIndex] = useState<number | null>(null);

  const handleCopy = () => {
    const text = sections.map(s => `## ${s.title}\n\n${s.content}`).join("\n\n---\n\n");
    navigator.clipboard.writeText(text);
    toast.success("Documento copiado!");
  };

  const handleExportPDF = () => {
    if (!docRef.current) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <!DOCTYPE html>
      <html><head><title>${title}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Plus Jakarta Sans', serif; color: #1a1a1a; padding: 60px; line-height: 1.7; }
        .cover { text-align: center; padding: 120px 0 80px; border-bottom: 3px solid #d4a843; margin-bottom: 50px; }
        .cover h1 { font-family: 'Space Grotesk', sans-serif; font-size: 32px; font-weight: 700; margin-bottom: 12px; color: #111; }
        .cover p { font-size: 14px; color: #666; }
        .cover .brand { font-size: 12px; text-transform: uppercase; letter-spacing: 3px; color: #d4a843; margin-bottom: 30px; }
        .section { margin-bottom: 40px; page-break-inside: avoid; }
        .section h2 { font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 600; color: #111; border-left: 3px solid #d4a843; padding-left: 14px; margin-bottom: 14px; }
        .section p, .section li { font-size: 14px; color: #333; white-space: pre-wrap; }
        .footer { text-align: center; margin-top: 60px; padding-top: 20px; border-top: 1px solid #e0e0e0; font-size: 11px; color: #999; }
        @media print { body { padding: 40px; } }
      </style></head><body>
      <div class="cover">
        <div class="brand">${brandName || "Premium Services"}</div>
        <h1>${title}</h1>
        ${subtitle ? `<p>${subtitle}</p>` : ""}
        ${clientName ? `<p style="margin-top: 20px;"><strong>Preparado para:</strong> ${clientName}</p>` : ""}
        <p style="margin-top: 8px; font-size: 12px; color: #999;">${date}</p>
      </div>
      ${sections.map(s => `
        <div class="section">
          <h2>${s.title}</h2>
          <p>${s.content}</p>
        </div>
      `).join("")}
      <div class="footer">Documento gerado por Premium Services Suite • ${date}</div>
      </body></html>
    `);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Action bar */}
      <div className="flex items-center gap-3 justify-end">
        <button onClick={handleCopy} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-muted transition-colors text-sm">
          <Copy className="w-4 h-4" /> Copiar
        </button>
        <button onClick={handleExportPDF} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity text-sm font-semibold">
          <Download className="w-4 h-4" /> Exportar PDF
        </button>
      </div>

      {/* Document preview */}
      <div ref={docRef} className="document-page p-8 lg:p-12 max-w-4xl mx-auto">
        {/* Cover */}
        <div className="text-center pb-8 mb-8 border-b-2 border-amber-400">
          <p className="text-[10px] uppercase tracking-[4px] text-amber-600 mb-4 font-semibold">
            {brandName || "Premium Services"}
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
          <div className="mt-6 flex justify-center gap-6 text-xs text-gray-400">
            {clientName && <span>Para: <strong className="text-gray-600">{clientName}</strong></span>}
            <span>{date}</span>
          </div>
        </div>

        {/* Sections - modular with edit/improve */}
        <div className="space-y-8">
          {sections.map((section, i) => (
            <SectionBlock
              key={i}
              index={i}
              title={section.title}
              content={section.content}
              onUpdate={(content) => onUpdateSection?.(i, content)}
              onImprove={async (instruction) => {
                setImprovingIndex(i);
                const result = await onImproveSection?.(section.title, instruction) || "";
                setImprovingIndex(null);
                return result;
              }}
              isImprovingAny={improvingIndex !== null}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
            <FileText className="w-3 h-3" />
            <span>Documento gerado por Premium Services Suite • {date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DocumentPreview;
