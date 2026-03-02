import { useState, useCallback, useRef } from "react";
import { toast } from "sonner";

interface GeneratedSection {
  title: string;
  content: string;
}

interface GenerateParams {
  formData: Record<string, string>;
  serviceId: string;
  serviceTitle: string;
  documentSections: string[];
  level: string;
  tone?: string;
}

interface EditParams {
  formData: Record<string, string>;
  serviceId: string;
  serviceTitle: string;
  editSection: string;
  editInstruction: string;
}

function parseSections(rawText: string): GeneratedSection[] {
  const sections: GeneratedSection[] = [];
  const parts = rawText.split("===SECTION===");
  for (const part of parts) {
    if (!part.trim()) continue;
    const contentSplit = part.split("===CONTENT===");
    if (contentSplit.length < 2) continue;
    const title = contentSplit[0].trim();
    const content = contentSplit[1].split("===END===")[0].trim();
    if (title && content) {
      sections.push({ title, content });
    }
  }
  return sections;
}

export function useStreamGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamText, setStreamText] = useState("");
  const [sections, setSections] = useState<GeneratedSection[] | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const streamRequest = useCallback(async (body: Record<string, unknown> | GenerateParams | EditParams) => {
    const controller = new AbortController();
    abortRef.current = controller;

    const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-strategy`;
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: "Erro desconhecido" }));
      throw new Error(err.error || `HTTP ${resp.status}`);
    }

    if (!resp.body) throw new Error("No response body");

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let fullText = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
        let line = buffer.slice(0, newlineIndex);
        buffer = buffer.slice(newlineIndex + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "") continue;
        if (!line.startsWith("data: ")) continue;
        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;
        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            fullText += content;
            setStreamText(fullText);
          }
        } catch {
          buffer = line + "\n" + buffer;
          break;
        }
      }
    }

    return fullText;
  }, []);

  const generate = useCallback(async (params: GenerateParams) => {
    setIsGenerating(true);
    setStreamText("");
    setSections(null);
    try {
      const fullText = await streamRequest(params);
      const parsed = parseSections(fullText);
      if (parsed.length > 0) {
        setSections(parsed);
      } else {
        // Fallback: treat as single section
        setSections(params.documentSections.map((title, i) => ({
          title,
          content: i === 0 ? fullText : "",
        })));
      }
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") return;
      toast.error(e instanceof Error ? e.message : "Erro ao gerar documento");
    } finally {
      setIsGenerating(false);
    }
  }, [streamRequest]);

  const editSectionAI = useCallback(async (params: EditParams): Promise<string> => {
    try {
      const fullText = await streamRequest(params);
      return fullText;
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Erro ao melhorar seção");
      return "";
    }
  }, [streamRequest]);

  const updateSection = useCallback((index: number, content: string) => {
    setSections(prev => {
      if (!prev) return prev;
      return prev.map((s, i) => i === index ? { ...s, content } : s);
    });
  }, []);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    setIsGenerating(false);
  }, []);

  return { isGenerating, streamText, sections, setSections, generate, editSectionAI, updateSection, cancel };
}
