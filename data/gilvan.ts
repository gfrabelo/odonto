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

export type MediaChapter = {
  time: number;
  timeLabel: string;
  label: string;
};

export type MediaVideo = {
  id: string;
  tag: string;
  program: string;
  title: string;
  shortTitle: string;
  description: string;
  durationLabel: string;
  isoDuration: string;
  uploadDate: string;
  videoSrc: string;
  posterSrc: string;
  whatsappContext: string;
  chapters: MediaChapter[];
};

export const gilvanMediaVideos: MediaVideo[] = [
  {
    id: "tecnologia-implantes",
    tag: "Destaque • Tecnologia & Implantes",
    program: "Balanço Geral Litoral • Record TV",
    title: "Implante Guiado em 15–20 min, Scanner 3D e Conforto sem Medo",
    shortTitle: "Tecnologia 3D, Implantes Guiados e Conforto",
    description:
      "Entrevista ao vivo mostrando como o planejamento virtual em 3D, a cirurgia guiada e o escaneamento digital eliminam a moldagem com massinha e trazem previsibilidade e tranquilidade ao paciente.",
    durationLabel: "9:20",
    isoDuration: "PT9M20S",
    uploadDate: "2026-10-28",
    videoSrc: "/gilvan/videos/record-tecnologia-implantes.mp4",
    posterSrc: "/gilvan/videos/record-tecnologia-implantes-poster.webp",
    whatsappContext:
      "Olá Dr. Gilvan! Assisti sua entrevista na Record TV sobre tecnologia 3D e implantes guiados e gostaria de agendar uma avaliação.",
    chapters: [
      { time: 72, timeLabel: "01:12", label: "Odontologia 100% digital" },
      { time: 122, timeLabel: "02:02", label: "Implante guiado em 15–20 min" },
      { time: 236, timeLabel: "03:56", label: "Scanner 3D (sem massinha)" },
      { time: 295, timeLabel: "04:55", label: "Para quem tem medo de dentista" },
      { time: 340, timeLabel: "05:40", label: "Alinhadores com prazo definido" },
    ],
  },
  {
    id: "bruxismo-esporte",
    tag: "Bruxismo, Siso & Rotina",
    program: "Balanço Geral Litoral • Record TV",
    title: "Bruxismo por Estresse, Inflamação no Siso e Desgaste do Esmalte",
    shortTitle: "Bruxismo, Siso Inflamado e Desgaste Ácido",
    description:
      "Como o apertamento dental (bruxismo), infecções silenciosas no dente do siso e bebidas ácidas afetam o sono, causam dores de cabeça e prejudicam o rendimento diário.",
    durationLabel: "6:59",
    isoDuration: "PT6M59S",
    uploadDate: "2026-11-11",
    videoSrc: "/gilvan/videos/record-bruxismo-esporte.mp4",
    posterSrc: "/gilvan/videos/record-bruxismo-esporte-poster.webp",
    whatsappContext:
      "Olá Dr. Gilvan! Vi sua entrevista na Record TV sobre bruxismo, siso e saúde bucal e gostaria de agendar uma consulta.",
    chapters: [
      { time: 72, timeLabel: "01:12", label: "Infecção no siso e reflexos no corpo" },
      { time: 106, timeLabel: "01:46", label: "Bruxismo, estresse e dor de cabeça" },
      { time: 198, timeLabel: "03:18", label: "Pericoronarite (dor no siso)" },
      { time: 262, timeLabel: "04:22", label: "Limão, isotônicos e desgaste ácido" },
      { time: 378, timeLabel: "06:18", label: "Lentes em porcelana e fio dental" },
    ],
  },
  {
    id: "prevencao-gengiva",
    tag: "Prevenção & Periodontia",
    program: "Balanço Geral Litoral • Record TV",
    title: "Cárie Silenciosa, Sangramento na Gengiva e Retração Gengival",
    shortTitle: "Prevenção, Cárie Silenciosa e Gengiva",
    description:
      "Orientações práticas para crianças, adultos e idosos: como identificar problemas antes da dor aparecer, diferença entre cárie e gengivite e cuidados com a retração da gengiva.",
    durationLabel: "9:07",
    isoDuration: "PT9M7S",
    uploadDate: "2026-11-25",
    videoSrc: "/gilvan/videos/record-prevencao-gengiva.mp4",
    posterSrc: "/gilvan/videos/record-prevencao-gengiva-poster.webp",
    whatsappContext:
      "Olá Dr. Gilvan! Assisti sua entrevista na Record TV sobre prevenção e cuidados com a gengiva e gostaria de marcar uma avaliação.",
    chapters: [
      { time: 52, timeLabel: "00:52", label: "Açúcar e o cafezinho diário" },
      { time: 138, timeLabel: "02:18", label: "Crianças e uso seguro do flúor" },
      { time: 232, timeLabel: "03:52", label: "Adultos e retração em idosos" },
      { time: 268, timeLabel: "04:28", label: "Cárie silenciosa (sem dor)" },
      { time: 402, timeLabel: "06:42", label: "Sangramento e gengivite" },
    ],
  },
];

export type ServiceVideoHighlight = {
  videoId: string;
  startSeconds: number;
  label: string;
};

export type Service = {
  section: string;
  name: string;
  description: string;
  videoHighlight?: ServiceVideoHighlight;
};

export const gilvanServices: Service[] = [
  {
    section: "tratamento-implantes",
    name: "Implantes Dentários e Reabilitação Oral",
    description:
      "Planejamento digital para repor dentes perdidos. Os implantes servem de apoio para próteses e são indicados após a avaliação da saúde bucal.",
    videoHighlight: {
      videoId: "tecnologia-implantes",
      startSeconds: 122,
      label: "Ver Dr. Gilvan explicando cirurgia guiada na Record TV (02:02)",
    },
  },
  {
    section: "tratamento-escaneamento",
    name: "Escaneamento Intraoral 3D",
    description:
      "Uma câmera pequena registra os dentes e a gengiva para criar um modelo digital em 3D. Em muitos casos, o escaneamento pode substituir a moldagem com massinha.",
    videoHighlight: {
      videoId: "tecnologia-implantes",
      startSeconds: 236,
      label: "Ver demonstração do Scanner 3D na Record TV (03:56)",
    },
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
    videoHighlight: {
      videoId: "bruxismo-esporte",
      startSeconds: 378,
      label: "Ver cuidados com lentes em porcelana na Record TV (06:18)",
    },
  },
  {
    section: "tratamento-periodontia",
    name: "Periodontia e Saúde da Gengiva",
    description:
      "Avaliação e tratamento da gengiva e dos tecidos que sustentam os dentes. Sangramento e retração da gengiva são alguns dos sinais que podem ser avaliados na consulta.",
    videoHighlight: {
      videoId: "prevencao-gengiva",
      startSeconds: 402,
      label: "Ver explicação sobre sangramento e gengiva na Record TV (06:42)",
    },
  },
  {
    section: "tratamento-preventiva",
    name: "Odontologia Integrada e Preventiva",
    description:
      "Consultas de rotina, limpeza profissional e orientações de higiene bucal. O acompanhamento ajuda a identificar cáries e alterações na gengiva mais cedo.",
    videoHighlight: {
      videoId: "prevencao-gengiva",
      startSeconds: 268,
      label: "Ver alerta sobre cárie silenciosa na Record TV (04:28)",
    },
  },
  {
    section: "tratamento-siso",
    name: "Cirurgia de Siso",
    description:
      "O Dr. Gilvan avalia a posição dos sisos e a saúde ao redor deles. Quando há indicação de extração, ele explica como será o procedimento.",
    videoHighlight: {
      videoId: "bruxismo-esporte",
      startSeconds: 198,
      label: "Ver explicação sobre inflamação no siso na Record TV (03:18)",
    },
  },
  {
    section: "tratamento-restauracoes",
    name: "Restaurações Dentárias",
    description:
      "A restauração recompõe a parte do dente danificada por cárie ou fratura. O material e a técnica dependem da avaliação do dente.",
  },
  {
    section: "tratamento-canal",
    name: "Tratamento de Canal",
    description:
      "Tratamento da parte interna do dente quando a polpa está inflamada ou infectada. O objetivo é preservar o dente sempre que possível.",
  },
  {
    section: "tratamento-ortodontia",
    name: "Ortodontia",
    description:
      "Avaliação de dentes desalinhados, espaços entre os dentes e problemas na mordida. O plano ortodôntico é definido conforme as necessidades de cada caso.",
    videoHighlight: {
      videoId: "tecnologia-implantes",
      startSeconds: 340,
      label: "Ver como funcionam os alinhadores digitais na Record TV (05:40)",
    },
  },
];
