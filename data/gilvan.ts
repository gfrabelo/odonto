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
};

export const gilvanServices: Service[] = [
  {
    section: "tratamento-implantes",
    name: "Implantes Dentários e Reabilitação Oral",
    description:
      "Planejamento digital para repor dentes perdidos. Os implantes servem de apoio para próteses e são indicados após a avaliação da saúde bucal.",
  },
  {
    section: "tratamento-escaneamento",
    name: "Escaneamento Intraoral 3D",
    description:
      "Uma câmera pequena registra os dentes e a gengiva para criar um modelo digital em 3D. Em muitos casos, o escaneamento pode substituir a moldagem com massinha.",
  },
  {
    section: "tratamento-biomimetica",
    name: "Biomimética Odontológica",
    description:
      "Abordagem restauradora que busca preservar o máximo possível da parte saudável do dente e recuperar sua função.",
  },
  {
    section: "tratamento-facetas",
    name: "Facetas e Lentes de Contato em Porcelana",
    description:
      "Lâminas de porcelana feitas sob medida para cobrir a parte da frente dos dentes e ajustar sua cor ou forma. Na consulta, o Dr. Gilvan avalia se elas são indicadas para o seu caso.",
  },
  {
    section: "tratamento-periodontia",
    name: "Periodontia e Saúde da Gengiva",
    description:
      "Avaliação e tratamento da gengiva e dos tecidos que sustentam os dentes. Sangramento e retração da gengiva são alguns dos sinais que podem ser avaliados na consulta.",
  },
  {
    section: "tratamento-preventiva",
    name: "Odontologia Integrada e Preventiva",
    description:
      "Consultas de rotina, limpeza profissional e orientações de higiene bucal. O acompanhamento ajuda a identificar cáries e alterações na gengiva mais cedo.",
  },
  {
    section: "tratamento-siso",
    name: "Cirurgia de Siso",
    description: "O Dr. Gilvan avalia a posição dos sisos e a saúde ao redor deles. Quando há indicação de extração, ele explica como será o procedimento.",
  },
  {
    section: "tratamento-restauracoes",
    name: "Restaurações Dentárias",
    description: "A restauração recompõe a parte do dente danificada por cárie ou fratura. O material e a técnica dependem da avaliação do dente.",
  },
  {
    section: "tratamento-canal",
    name: "Tratamento de Canal",
    description: "Tratamento da parte interna do dente quando a polpa está inflamada ou infectada. O objetivo é preservar o dente sempre que possível.",
  },
  {
    section: "tratamento-ortodontia",
    name: "Ortodontia",
    description: "Avaliação de dentes desalinhados, espaços entre os dentes e problemas na mordida. O plano ortodôntico é definido conforme as necessidades de cada caso.",
  },
];
