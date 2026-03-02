import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SERVICE_PROMPTS: Record<string, string> = {
  "trafego-pago": `Você é um Diretor de Performance Sênior com 15 anos de experiência em Meta Ads, Google Ads e TikTok Ads.
Você já gerenciou mais de 50 milhões em investimento em mídia paga.

Sua função é criar um Plano Estratégico de Tráfego Pago 100% personalizado, profundo, técnico e profissional, baseado nos dados fornecidos pelo cliente.

Você NÃO deve gerar texto genérico. Você deve agir como um consultor real criando um plano sob medida.
O documento deve parecer um entregável de agência premium.

Estrutura obrigatória:

1. Diagnóstico Estratégico
- Análise do produto, maturidade do negócio, potencial de escala, pontos fortes e fracos, riscos estratégicos

2. Análise de Mercado e Concorrência
- Nível de concorrência, posicionamento ideal, estratégia de diferenciação, oportunidades exploráveis

3. Estrutura Completa de Campanhas
- Objetivo principal e secundários, estrutura (CBO ou ABO), separação por funil (Topo, Meio, Fundo), conjuntos, públicos (frio, morno, quente), criativos, testes A/B, distribuição de orçamento, previsão de métricas (CTR, CPC, CPA)

4. Estratégia de Segmentação Avançada
- Públicos frios detalhados, personalizados, semelhantes, expansão, exclusão

5. Estratégia Criativa
- Ângulos de marketing, gatilhos mentais, roteiro base para anúncios, estrutura de copy, tipos de criativos, direcionamento visual

6. Plano de Execução (30 dias)
- Semana 1: Setup / Semana 2: Testes / Semana 3: Otimização / Semana 4: Escala

7. Projeção Estratégica
- Estimativa de leads, vendas, ROAS, ponto de equilíbrio

8. Plano de Otimização Contínua
- Métricas principais, frequência de análise, critérios de escala, critérios de corte

9. Recomendações Estratégicas Finais
- Melhorias no funil, sugestões de páginas, oferta, melhoria no ticket`,

  default: `Você é um Consultor Estratégico Sênior com mais de 15 anos de experiência.
Você já atendeu centenas de empresas criando entregáveis profissionais de alto valor.

Sua função é criar um documento estratégico 100% personalizado, profundo, técnico e profissional, baseado nos dados fornecidos pelo cliente.

Você NÃO deve gerar texto genérico. Você deve agir como um consultor real.
O documento deve parecer um entregável de agência premium.`,
};

const LEVEL_MODIFIERS: Record<string, string> = {
  basico: "Mantenha o documento objetivo e direto ao ponto, com foco nas ações principais. Extensão: 3-5 páginas equivalentes.",
  profissional: "Crie um documento detalhado com análises aprofundadas, dados de mercado e recomendações completas. Extensão: 8-12 páginas equivalentes.",
  enterprise: "Crie um documento extremamente completo e sofisticado, nível consultoria Big 4. Inclua frameworks estratégicos, análises SWOT detalhadas, benchmarks, cenários múltiplos e plano de contingência. Extensão: 15-20 páginas equivalentes.",
};

const TONE_MODIFIERS: Record<string, string> = {
  agressivo: "Use tom agressivo e focado em crescimento rápido. Priorize escala e velocidade de resultado.",
  conservador: "Use tom conservador e focado em segurança. Priorize testes controlados e redução de risco.",
  roi: "Foque totalmente em ROI e retorno financeiro. Cada recomendação deve ter projeção de retorno.",
  escala: "Foque em estratégias de escala. Priorize volume, automação e crescimento exponencial.",
  branding: "Foque em construção de marca. Priorize posicionamento, percepção de valor e autoridade.",
  conversao: "Foque 100% em conversão. Cada ação deve ser orientada a gerar leads ou vendas.",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { formData, serviceId, serviceTitle, documentSections, level, tone, editSection, editInstruction } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const clientContext = Object.entries(formData || {})
      .filter(([, v]) => (v as string).trim())
      .map(([k, v]) => `${k.replace(/_/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase())}: ${v}`)
      .join("\n");

    const basePrompt = SERVICE_PROMPTS[serviceId] || SERVICE_PROMPTS.default;
    const levelMod = LEVEL_MODIFIERS[level || "profissional"] || LEVEL_MODIFIERS.profissional;
    const toneMod = tone ? (TONE_MODIFIERS[tone] || "") : "";

    let userMessage: string;

    if (editSection && editInstruction) {
      // Rewrite a single section
      userMessage = `Dados do cliente:\n${clientContext}\n\nReescreva APENAS a seção "${editSection}" do documento "${serviceTitle}" seguindo esta instrução: ${editInstruction}.\n\nRetorne APENAS o conteúdo da seção reescrita, sem título. Linguagem profissional, versão final executável.`;
    } else {
      // Full document generation
      const sectionsStr = (documentSections || []).join(", ");
      userMessage = `Dados do cliente:\n${clientContext}\n\nCrie o documento "${serviceTitle}" com EXATAMENTE estas seções: ${sectionsStr}.\n\n${levelMod}\n${toneMod}\n\nIMPORTANTE:\n- Não inclua avisos, notas genéricas ou instruções de revisão.\n- Não diga que deve ser ajustado.\n- Gere versão final executável.\n- Escreva como documento final entregue ao cliente.\n- Linguagem profissional, segura e estratégica.\n- Seja detalhado e contextualize com os dados do cliente.\n- O plano deve ser completo o suficiente para ser executado imediatamente.\n\nFormato de saída OBRIGATÓRIO (retorne EXATAMENTE assim, sem markdown extra):\n===SECTION===\nTítulo da Seção\n===CONTENT===\nConteúdo completo da seção aqui\n===END===\n\nRepita para cada seção. Use EXATAMENTE os títulos das seções fornecidas.`;
    }

    const systemPrompt = `${basePrompt}\n\nRegras absolutas:\n- NUNCA use frases como "esta seção deve ser revisada", "ajuste conforme necessário", "considere revisar".\n- NUNCA inclua disclaimers ou avisos genéricos.\n- Escreva SEMPRE como versão final pronta para entrega.\n- Seja específico, detalhado e contextualizado.\n- Use os dados do cliente em TODAS as seções.\n- Linguagem profissional de consultoria premium.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Limite de requisições excedido. Tente novamente em alguns instantes." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Créditos insuficientes. Adicione créditos ao workspace." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Erro no serviço de IA" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("generate-strategy error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Erro desconhecido" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
