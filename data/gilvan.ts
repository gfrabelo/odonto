export const gilvan = {
  name: "Dr. Gilvan Salvadori Ferro",
  title: "Dentista em Santos",
  practiceSince: 2003,
  cro: "CRO-SP 81.026",
  specialties: ["Implantodontia", "Periodontia"],
  postgraduate: "Psicologia Estética",
  city: "Santos",
  state: "SP",
  street: "Av. Conselheiro Nébias, 703, conjuntos 1202 e 1203",
  neighborhood: "Boqueirão",
  postalCode: "11045-003",
  phone: "+551332844516",
  phoneDisplay: "(13) 3284-4516",
  whatsapp: "5513991629130",
  whatsappDisplay: "(13) 99162-9130",
  instagram: "@dr.gilvansf_",
  instagramUrl: "https://www.instagram.com/dr.gilvansf_/",
  hours: ["Segunda a sexta, 08h30 às 19h00", "Atendimentos com hora marcada e pontualidade"],
  portrait: "/gilvan/dr-gilvan.webp",
};

export const gilvanAddress = `${gilvan.street}, ${gilvan.neighborhood}, ${gilvan.city}/${gilvan.state}, CEP ${gilvan.postalCode}`;
export const gilvanMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gilvanAddress)}`;

export type Service = {
  section: string;
  name: string;
  description: string;
  image?: string;
};

export const gilvanServices: Service[] = [
  {
    section: "tratamento-implantes",
    name: "Implantes Dentários & Reabilitação Oral",
    description:
      "Planejamento 3D computadorizado para repor dentes perdidos com estabilidade, conforto mastigatório e harmonia estética.",
    image: "/gilvan/implantes.webp",
  },
  {
    section: "tratamento-escaneamento",
    name: "Escaneamento Intraoral Digital 3D",
    description:
      "Zero moldagens convencionais com massinha. Mapeamento óptico digital de alta definição, rápido e 100% confortável.",
    image: "/gilvan/escaneamento-3d.webp",
  },
  {
    section: "tratamento-biomimetica",
    name: "Biomimética Odontológica",
    description:
      "Filosofia avançada de preservação estrutural que recria a biomecânica natural dos dentes sem desgastes agressivos.",
    image: "/gilvan/biomimetica.webp",
  },
  {
    section: "tratamento-facetas",
    name: "Facetas & Lentes de Contato em Porcelana",
    description:
      "Personalização de cor, forma e textura com porcelanas ultrafinas, valorizando sua expressão sem artificialidade.",
    image: "/gilvan/facetas.webp",
  },
  {
    section: "tratamento-periodontia",
    name: "Periodontia & Saúde Gengival",
    description:
      "Cuidado especializado dos tecidos de sustentação e plástica gengival para estabilidade biológica e alinhamento do sorriso.",
    image: "/gilvan/consultorio.webp",
  },
  {
    section: "tratamento-preventiva",
    name: "Odontologia Integrada & Preventiva",
    description:
      "Acompanhamento continuado, profilaxia profunda e diagnósticos precoces para preservar sua saúde oral por décadas.",
    image: "/gilvan/recepcao.webp",
  },
  {
    section: "tratamento-siso",
    name: "Cirurgia de Siso",
    description: "Avaliação dos dentes do siso e planejamento da extração quando indicada.",
  },
  {
    section: "tratamento-restauracoes",
    name: "Restaurações Dentárias",
    description: "Reconstrução de dentes afetados por cáries ou fraturas para recuperar sua forma e função.",
  },
  {
    section: "tratamento-canal",
    name: "Tratamento de Canal",
    description: "Tratamento da parte interna do dente quando a polpa está inflamada ou infectada, com o objetivo de preservar o dente.",
  },
  {
    section: "tratamento-ortodontia",
    name: "Ortodontia",
    description: "Avaliação do alinhamento dos dentes e da mordida para planejar o tratamento ortodôntico.",
  },
];
