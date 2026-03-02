import { PremiumService } from "../types";

export const premiumServices: PremiumService[] = [
  {
    id: "plano-marketing",
    title: "Plano de Marketing Estratégico",
    subtitle: "Estratégia completa de marketing digital",
    description: "Gere um plano de marketing profissional completo com análise de mercado, público-alvo, posicionamento, canais, cronograma, metas e KPIs.",
    icon: "📊",
    color: "from-amber-500/20 to-orange-600/20",
    tag: "Mais Popular",
    documentSections: ["Análise de Mercado", "Público-Alvo", "Posicionamento", "Estratégia de Canais", "Cronograma", "Metas", "KPIs"],
    sections: [
      {
        id: "empresa", title: "Sobre a Empresa", description: "Informações do negócio",
        fields: [
          { id: "nome_empresa", label: "Nome da empresa", type: "text", placeholder: "Ex: Digital Agency", required: true },
          { id: "segmento", label: "Segmento de atuação", type: "text", placeholder: "Ex: Marketing Digital", required: true },
          { id: "descricao", label: "Descrição do negócio", type: "textarea", placeholder: "Descreva o que a empresa faz..." },
          { id: "diferencial", label: "Diferencial competitivo", type: "textarea", placeholder: "O que torna essa empresa única?" },
        ],
      },
      {
        id: "publico", title: "Público-Alvo", description: "Defina seu público",
        fields: [
          { id: "publico_alvo", label: "Público-alvo principal", type: "textarea", placeholder: "Descreva o perfil ideal do cliente" },
          { id: "faixa_etaria", label: "Faixa etária", type: "text", placeholder: "Ex: 25-45 anos" },
          { id: "localizacao", label: "Localização", type: "text", placeholder: "Ex: Brasil, São Paulo" },
          { id: "dores", label: "Principais dores do público", type: "textarea", placeholder: "Quais problemas o público enfrenta?" },
        ],
      },
      {
        id: "objetivos", title: "Objetivos e Metas", description: "Defina seus objetivos",
        fields: [
          { id: "objetivo_principal", label: "Objetivo principal", type: "text", placeholder: "Ex: Aumentar vendas em 50%" },
          { id: "orcamento", label: "Orçamento mensal estimado", type: "text", placeholder: "Ex: R$ 5.000" },
          { id: "prazo", label: "Prazo do plano", type: "select", options: ["3 meses", "6 meses", "12 meses"] },
          { id: "canais", label: "Canais desejados", type: "textarea", placeholder: "Ex: Instagram, Google Ads, Email..." },
        ],
      },
    ],
  },
  {
    id: "trafego-pago",
    title: "Plano de Tráfego Pago",
    subtitle: "Campanhas profissionais de mídia paga",
    description: "Estruture campanhas completas com segmentação, criativos, distribuição de orçamento e projeção de resultados.",
    icon: "📈",
    color: "from-blue-500/20 to-cyan-600/20",
    tag: "Alta Demanda",
    documentSections: ["Estrutura de Campanhas", "Segmentação", "Estratégia Criativa", "Distribuição de Orçamento", "Projeção de Resultados"],
    sections: [
      {
        id: "negocio", title: "Dados do Negócio", description: "Informações base",
        fields: [
          { id: "nome", label: "Nome do negócio", type: "text", required: true },
          { id: "produto", label: "Produto/Serviço principal", type: "text", required: true },
          { id: "ticket_medio", label: "Ticket médio", type: "text", placeholder: "Ex: R$ 500" },
          { id: "objetivo", label: "Objetivo da campanha", type: "select", options: ["Vendas", "Leads", "Tráfego", "Reconhecimento"] },
        ],
      },
      {
        id: "orcamento", title: "Orçamento e Prazo", description: "Investimento planejado",
        fields: [
          { id: "orcamento_mensal", label: "Orçamento mensal", type: "text", placeholder: "Ex: R$ 3.000" },
          { id: "plataformas", label: "Plataformas desejadas", type: "textarea", placeholder: "Ex: Meta Ads, Google Ads" },
          { id: "duracao", label: "Duração da campanha", type: "select", options: ["1 mês", "3 meses", "6 meses"] },
        ],
      },
    ],
  },
  {
    id: "proposta-comercial",
    title: "Proposta Comercial Profissional",
    subtitle: "Propostas que vendem",
    description: "Crie propostas comerciais completas com capa, escopo, entregáveis, cronograma, investimento e termos.",
    icon: "🏢",
    color: "from-emerald-500/20 to-teal-600/20",
    tag: "Essencial",
    documentSections: ["Capa", "Apresentação", "Escopo do Projeto", "Entregáveis", "Cronograma", "Investimento", "Termos e Condições"],
    sections: [
      {
        id: "prestador", title: "Dados do Prestador", description: "Suas informações",
        fields: [
          { id: "nome_prestador", label: "Nome / Empresa", type: "text", required: true },
          { id: "cargo", label: "Cargo / Função", type: "text" },
          { id: "contato", label: "Email / Telefone", type: "text" },
        ],
      },
      {
        id: "cliente", title: "Dados do Cliente", description: "Para quem é a proposta",
        fields: [
          { id: "nome_cliente", label: "Nome do cliente", type: "text", required: true },
          { id: "empresa_cliente", label: "Empresa do cliente", type: "text" },
          { id: "necessidade", label: "Necessidade identificada", type: "textarea" },
        ],
      },
      {
        id: "proposta", title: "Detalhes da Proposta", description: "O que será entregue",
        fields: [
          { id: "servico", label: "Serviço oferecido", type: "text", required: true },
          { id: "escopo", label: "Escopo detalhado", type: "textarea", placeholder: "Descreva tudo que será entregue" },
          { id: "valor", label: "Valor do investimento", type: "text", placeholder: "Ex: R$ 5.000" },
          { id: "prazo_entrega", label: "Prazo de entrega", type: "text", placeholder: "Ex: 30 dias" },
          { id: "forma_pagamento", label: "Forma de pagamento", type: "textarea", placeholder: "Ex: 50% no início, 50% na entrega" },
        ],
      },
    ],
  },
  {
    id: "estrategia-ecommerce",
    title: "Estratégia para E-commerce",
    subtitle: "Posicionamento e funil completo",
    description: "Monte uma estratégia completa de e-commerce com posicionamento, ofertas, funil, upsell e retenção.",
    icon: "🛍️",
    color: "from-purple-500/20 to-pink-600/20",
    tag: "E-commerce",
    documentSections: ["Posicionamento", "Estratégia de Oferta", "Funil de Vendas", "Upsell & Cross-sell", "Retenção"],
    sections: [
      {
        id: "loja", title: "Sobre a Loja", description: "Dados do e-commerce",
        fields: [
          { id: "nome_loja", label: "Nome da loja", type: "text", required: true },
          { id: "nicho", label: "Nicho / Categoria", type: "text", required: true },
          { id: "ticket", label: "Ticket médio", type: "text" },
          { id: "plataforma", label: "Plataforma", type: "select", options: ["Shopify", "WooCommerce", "Nuvemshop", "Outra"] },
        ],
      },
      {
        id: "objetivos", title: "Objetivos", description: "Metas do e-commerce",
        fields: [
          { id: "meta_faturamento", label: "Meta de faturamento mensal", type: "text" },
          { id: "desafios", label: "Principais desafios", type: "textarea" },
        ],
      },
    ],
  },
  {
    id: "plano-conteudo",
    title: "Plano de Conteúdo Mensal",
    subtitle: "Calendário editorial completo",
    description: "Gere um calendário de conteúdo estruturado com pilares, roteiros resumidos e estratégia de crescimento.",
    icon: "📱",
    color: "from-rose-500/20 to-red-600/20",
    tag: "Conteúdo",
    documentSections: ["Calendário Editorial", "Pilares de Conteúdo", "Roteiros Resumidos", "Estratégia de Crescimento"],
    sections: [
      {
        id: "perfil", title: "Perfil do Projeto", description: "Sobre o projeto",
        fields: [
          { id: "nome_perfil", label: "Nome do perfil / marca", type: "text", required: true },
          { id: "nicho_conteudo", label: "Nicho", type: "text", required: true },
          { id: "redes", label: "Redes sociais utilizadas", type: "textarea", placeholder: "Instagram, TikTok, YouTube..." },
          { id: "frequencia", label: "Frequência de postagem desejada", type: "select", options: ["Diária", "3x por semana", "Semanal"] },
        ],
      },
      {
        id: "estrategia", title: "Estratégia", description: "Direcionamento",
        fields: [
          { id: "objetivo_conteudo", label: "Objetivo do conteúdo", type: "select", options: ["Engajamento", "Vendas", "Autoridade", "Crescimento"] },
          { id: "tom_voz", label: "Tom de voz", type: "select", options: ["Profissional", "Descontraído", "Educativo", "Inspirador"] },
          { id: "temas", label: "Temas principais", type: "textarea" },
        ],
      },
    ],
  },
  {
    id: "funil-vendas",
    title: "Funil de Vendas Completo",
    subtitle: "Topo, meio e fundo estruturados",
    description: "Construa um funil de vendas completo com páginas, sequências e estratégia de conversão.",
    icon: "🎯",
    color: "from-yellow-500/20 to-amber-600/20",
    tag: "Conversão",
    documentSections: ["Topo de Funil", "Meio de Funil", "Fundo de Funil", "Páginas Necessárias", "Sequências", "Estratégia de Conversão"],
    sections: [
      {
        id: "produto", title: "Produto / Oferta", description: "O que será vendido",
        fields: [
          { id: "nome_produto", label: "Nome do produto/serviço", type: "text", required: true },
          { id: "preco", label: "Preço", type: "text", required: true },
          { id: "tipo_venda", label: "Tipo de venda", type: "select", options: ["Produto digital", "Serviço", "SaaS", "E-commerce"] },
          { id: "publico_funil", label: "Público-alvo", type: "textarea" },
        ],
      },
    ],
  },
  {
    id: "branding",
    title: "Branding Estratégico",
    subtitle: "Identidade de marca completa",
    description: "Defina arquétipo, tom de voz, posicionamento e proposta de valor da marca.",
    icon: "🧠",
    color: "from-indigo-500/20 to-violet-600/20",
    tag: "Branding",
    documentSections: ["Arquétipo de Marca", "Tom de Voz", "Posicionamento", "Proposta de Valor", "Identidade Visual"],
    sections: [
      {
        id: "marca", title: "Sobre a Marca", description: "Dados da marca",
        fields: [
          { id: "nome_marca", label: "Nome da marca", type: "text", required: true },
          { id: "segmento_marca", label: "Segmento", type: "text", required: true },
          { id: "valores", label: "Valores da marca", type: "textarea" },
          { id: "concorrentes", label: "Principais concorrentes", type: "textarea" },
          { id: "personalidade", label: "Como quer ser percebida?", type: "textarea" },
        ],
      },
    ],
  },
  {
    id: "estruturacao-agencia",
    title: "Plano de Agência Digital",
    subtitle: "Estruturação completa de agência",
    description: "Monte a estrutura da sua agência com modelo de serviço, precificação, operação e aquisição de clientes.",
    icon: "💼",
    color: "from-sky-500/20 to-blue-600/20",
    tag: "Agências",
    documentSections: ["Modelo de Serviço", "Precificação", "Estrutura Operacional", "Estratégia de Aquisição"],
    sections: [
      {
        id: "agencia", title: "Sobre a Agência", description: "Dados iniciais",
        fields: [
          { id: "nome_agencia", label: "Nome da agência", type: "text", required: true },
          { id: "servicos_agencia", label: "Serviços oferecidos", type: "textarea", required: true },
          { id: "equipe", label: "Tamanho da equipe", type: "select", options: ["Solo", "2-5 pessoas", "6-15 pessoas", "15+"] },
          { id: "modelo", label: "Modelo de trabalho", type: "select", options: ["Remoto", "Presencial", "Híbrido"] },
        ],
      },
    ],
  },
  {
    id: "diagnostico-digital",
    title: "Diagnóstico Digital Completo",
    subtitle: "Análise 360° do negócio",
    description: "Faça uma análise completa com pontos fortes, fracos, oportunidades e recomendações estratégicas.",
    icon: "📊",
    color: "from-teal-500/20 to-emerald-600/20",
    tag: "Diagnóstico",
    documentSections: ["Pontos Fortes", "Pontos Fracos", "Oportunidades", "Ameaças", "Recomendações"],
    sections: [
      {
        id: "negocio_diag", title: "Dados do Negócio", description: "Informações atuais",
        fields: [
          { id: "nome_negocio", label: "Nome do negócio", type: "text", required: true },
          { id: "site", label: "URL do site", type: "text" },
          { id: "redes_diag", label: "Redes sociais ativas", type: "textarea" },
          { id: "faturamento", label: "Faturamento mensal atual", type: "text" },
          { id: "desafios_diag", label: "Maiores desafios atuais", type: "textarea" },
        ],
      },
    ],
  },
  {
    id: "contrato-escopo",
    title: "Contrato + Escopo Profissional",
    subtitle: "Documentação jurídica estruturada",
    description: "Gere um modelo de contrato profissional com cláusulas, responsabilidades, pagamento e garantias.",
    icon: "📄",
    color: "from-slate-500/20 to-gray-600/20",
    tag: "Jurídico",
    documentSections: ["Partes Envolvidas", "Objeto do Contrato", "Escopo de Trabalho", "Responsabilidades", "Pagamento", "Prazos", "Garantias", "Cláusulas Gerais"],
    sections: [
      {
        id: "contratante", title: "Dados do Contratante", description: "Quem contrata",
        fields: [
          { id: "nome_contratante", label: "Nome completo / Razão social", type: "text", required: true },
          { id: "doc_contratante", label: "CPF / CNPJ", type: "text" },
          { id: "endereco_contratante", label: "Endereço", type: "text" },
        ],
      },
      {
        id: "contratado", title: "Dados do Contratado", description: "Quem presta o serviço",
        fields: [
          { id: "nome_contratado", label: "Nome completo / Razão social", type: "text", required: true },
          { id: "doc_contratado", label: "CPF / CNPJ", type: "text" },
          { id: "servico_contrato", label: "Serviço a ser prestado", type: "textarea", required: true },
          { id: "valor_contrato", label: "Valor total", type: "text", required: true },
          { id: "forma_pgto", label: "Forma de pagamento", type: "textarea" },
          { id: "prazo_contrato", label: "Prazo de execução", type: "text" },
        ],
      },
    ],
  },
];
