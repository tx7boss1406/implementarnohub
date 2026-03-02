import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Pencil, Check, X, Loader2 } from "lucide-react";

interface SectionBlockProps {
  index: number;
  title: string;
  content: string;
  onUpdate: (content: string) => void;
  onImprove: (instruction: string) => Promise<string>;
  isImprovingAny: boolean;
}

const SectionBlock = ({ title, content, onUpdate, onImprove, isImprovingAny }: SectionBlockProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(content);
  const [isImproving, setIsImproving] = useState(false);

  const handleSave = () => {
    onUpdate(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(content);
    setIsEditing(false);
  };

  const handleImprove = async () => {
    setIsImproving(true);
    const result = await onImprove("Melhore esta seção tornando-a mais detalhada, estratégica e personalizada. Mantenha o contexto.");
    if (result) {
      onUpdate(result);
      setEditValue(result);
    }
    setIsImproving(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative"
    >
      {/* Section header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 rounded-full bg-amber-400" />
          <h2 className="font-display text-lg font-semibold text-gray-800">{title}</h2>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {!isEditing && (
            <>
              <button
                onClick={() => { setEditValue(content); setIsEditing(true); }}
                className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                title="Editar"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleImprove}
                disabled={isImproving || isImprovingAny}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors disabled:opacity-40"
                title="Melhorar com IA"
              >
                {isImproving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Melhorar
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      {isEditing ? (
        <div className="space-y-2 pl-4">
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            rows={Math.max(6, editValue.split("\n").length)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 resize-y"
          />
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-green-50 text-green-700 hover:bg-green-100 transition-colors">
              <Check className="w-3 h-3" /> Salvar
            </button>
            <button onClick={handleCancel} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors">
              <X className="w-3 h-3" /> Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="pl-4 cursor-pointer" onDoubleClick={() => { setEditValue(content); setIsEditing(true); }}>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{content}</p>
        </div>
      )}
    </motion.div>
  );
};

export default SectionBlock;
