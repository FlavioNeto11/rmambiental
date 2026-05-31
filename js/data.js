/* ============================================================
   RM AMBIENTAL — Dados centrais (serviços, contato)
   Edite CONTACT com as informações reais da empresa.
   ============================================================ */

const CONTACT = {
  whatsapp: "5500000000000",          // <-- coloque o número real com DDI+DDD (ex.: 5562999999999)
  whatsappMsg: "Olá! Vim pelo site da RM Ambiental e gostaria de um diagnóstico.",
  email: "contato@rmambiental.com.br", // <-- e-mail real
  instagram: "#",
  linkedin: "#",
};

// ícones SVG inline (stroke usa currentColor/var)
const I = {
  licenca: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M9 12h6M9 16h6M9 8h2"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/></svg>',
  engenharia: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="m14 7 3 3M5 19l1-4 9-9 3 3-9 9-4 1Z"/><path d="M16 5l3 3"/></svg>',
  consultoria: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg>',
  auditoria: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M9 11l1.5 1.5L14 9"/></svg>',
  residuos: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/></svg>',
  monitoramento: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg>',
  sustentabilidade: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 22c5-2 8-6 8-12V5l-8-3-8 3v5c0 6 3 10 8 12Z"/><path d="M12 12c0-3 2-4 4-4-1 3-2 4-4 4Zm0 0c0-3-2-4-4-4 1 3 2 4 4 4Zm0 0v5"/></svg>',
  risco: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M10.3 3.2 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>',
};

const SERVICES = [
  {
    id: "licenciamento",
    icon: I.licenca,
    title: "Licenciamento Ambiental",
    short: "Processo pelo qual a instalação, ampliação e operação de empreendimentos são previamente autorizados.",
    lead: "Conduzimos todo o procedimento junto aos órgãos competentes — da Licença Prévia à de Operação — garantindo conformidade e previsibilidade.",
    items: [
      "Licença Prévia (LP), de Instalação (LI) e de Operação (LO)",
      "Estudos ambientais (EIA/RIMA, RAS, PCA, RCA)",
      "Protocolo e interlocução com órgãos federais, estaduais e municipais",
      "Gestão e cumprimento de condicionantes",
      "Renovações, regularizações e licenças corretivas",
    ],
    tags: ["LP / LI / LO", "EIA/RIMA", "Condicionantes", "Regularização"],
  },
  {
    id: "engenharia-ambiental",
    icon: I.engenharia,
    title: "Engenharia Ambiental",
    short: "Soluções de engenharia e construção civil orientadas à eficiência e baixo impacto.",
    lead: "Projetamos e executamos obras e sistemas com inteligência ambiental — tratamento, drenagem, contenção e infraestrutura sustentável.",
    items: [
      "Projetos de tratamento de água e efluentes",
      "Sistemas de drenagem e contenção",
      "Infraestrutura e construção civil sustentável",
      "Projetos de reaproveitamento e reciclagem de água",
      "Acompanhamento e supervisão técnica de obras",
    ],
    tags: ["Efluentes", "Drenagem", "Obras", "Reúso de água"],
  },
  {
    id: "consultoria",
    icon: I.consultoria,
    title: "Consultoria & Assessoria",
    short: "Avaliação ambiental estratégica e suporte técnico contínuo para a sua operação.",
    lead: "Acompanhamento especializado para decisões seguras: due diligence, avaliação estratégica e assessoria permanente.",
    items: [
      "Avaliação ambiental estratégica",
      "Due diligence e avaliação em aquisições",
      "Análise de ciclo de vida de produtos",
      "Compras sustentáveis e avaliação de fornecedores",
      "Assessoria técnica recorrente",
    ],
    tags: ["Due diligence", "ACV", "Estratégia", "Compras verdes"],
  },
  {
    id: "auditoria",
    icon: I.auditoria,
    title: "Auditoria Ambiental",
    short: "Verificação independente de conformidade legal e desempenho ambiental.",
    lead: "Auditorias técnicas que identificam riscos, não conformidades e oportunidades de melhoria antes que se tornem passivos.",
    items: [
      "Auditoria de conformidade legal",
      "Auditoria de sistemas de gestão (ISO 14001)",
      "Avaliação de passivos ambientais",
      "Due diligence ambiental para M&A",
      "Planos de adequação e correção",
    ],
    tags: ["Conformidade", "ISO 14001", "Passivos", "M&A"],
  },
  {
    id: "residuos",
    icon: I.residuos,
    title: "Gestão de Resíduos",
    short: "Planos completos de gerenciamento, logística reversa e destinação adequada.",
    lead: "Estruturamos a gestão de resíduos da geração à destinação final, com rastreabilidade e segurança jurídica.",
    items: [
      "Plano de Gerenciamento de Resíduos Sólidos (PGRS)",
      "Logística reversa e inventário de resíduos",
      "Caracterização e classificação (NBR 10004)",
      "Destinação e descaracterização adequadas",
      "Indicadores e relatórios de desempenho",
    ],
    tags: ["PGRS", "Logística reversa", "NBR 10004", "Rastreabilidade"],
  },
  {
    id: "monitoramento",
    icon: I.monitoramento,
    title: "Monitoramento Ambiental",
    short: "Acompanhamento contínuo de água, ar, ruído, fauna e flora.",
    lead: "Redes de monitoramento e relatórios técnicos que comprovam o desempenho ambiental e atendem às condicionantes.",
    items: [
      "Monitoramento de qualidade da água e do ar",
      "Monitoramento de ruído e vibração",
      "Programas de fauna e flora",
      "Coleta, análise e laudos técnicos",
      "Relatórios periódicos para órgãos licenciadores",
    ],
    tags: ["Água", "Ar", "Ruído", "Fauna & Flora"],
  },
  {
    id: "sustentabilidade",
    icon: I.sustentabilidade,
    title: "Sustentabilidade & ESG",
    short: "Gestão de projetos de sustentabilidade, ESG e baixo carbono.",
    lead: "Transformamos compromissos ambientais em programas mensuráveis: inventário de carbono, ESG e projetos florestais.",
    items: [
      "Inventário e estratégia de carbono",
      "Programas e relatórios ESG",
      "Gestão de projetos florestais e reflorestamento",
      "Recomposição de Áreas de Preservação Permanente",
      "Metas e indicadores de sustentabilidade",
    ],
    tags: ["ESG", "Carbono", "Reflorestamento", "APP"],
  },
  {
    id: "areas-contaminadas",
    icon: I.risco,
    title: "Áreas Contaminadas & Risco",
    short: "Investigação de passivos e avaliação de risco à saúde e ao ambiente.",
    lead: "Diagnóstico, investigação e remediação de áreas contaminadas com análise de risco fundamentada.",
    items: [
      "Investigação ambiental preliminar e confirmatória",
      "Investigação detalhada e modelo conceitual",
      "Avaliação de risco à saúde humana",
      "Planos de intervenção e remediação",
      "Acompanhamento e encerramento junto ao órgão",
    ],
    tags: ["Investigação", "Remediação", "Análise de risco", "Passivo"],
  },
];
