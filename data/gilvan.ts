export const gilvan = {
  name: "Dr. Gilvan Salvadori Ferro",
  title: "Dentista em Santos",
  practiceSince: 2003,
  cro: "CRO-SP 81.026",
  specialties: ["Implantodontia", "Periodontia"],
  postgraduate: "Odontologia Estética",
  additionalFormation: [
    "Experiência em Reabilitação Oral",
    "Formação em Biomimética",
  ],
  accreditations: [
    {
      label: "Cooperado Convênio",
      name: "Uniodonto",
      area: "Implantes e Prótese",
      description: "Cooperado convênio Uniodonto na área de Implantes e Prótese Dentária.",
    },
    {
      label: "Credenciado",
      name: "Petrobras (Petros)",
      area: "Implantodontia",
      description: "Profissional credenciado Petrobras (Petros) na área de Implantodontia.",
    },
  ],
  city: "Santos",
  state: "SP",
  street: "Av. Conselheiro Nébias, 703, conjuntos 1202 e 1203",
  neighborhood: "Boqueirão",
  postalCode: "11045-003",
  phone: "+551332862967",
  phoneDisplay: "(13) 3286-2967",
  phones: [
    { href: "+551332862967", display: "(13) 3286-2967" },
    { href: "+551332844516", display: "(13) 3284-4516" },
  ],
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

export type ClinicalCaseStep = {
  shortLabel: string;
  title: string;
  description: string;
  imageSrc: string;
};

export type ClinicalCase = {
  title: string;
  badge: string;
  steps: ClinicalCaseStep[];
};

export type Service = {
  section: string;
  name: string;
  description: string;
  videoHighlight?: ServiceVideoHighlight;
  clinicalCase?: ClinicalCase;
};

export const gilvanServices: Service[] = [
  {
    section: "tratamento-implantes",
    name: "Implantes Dentários e Reabilitação Oral",
    description:
      "Recupere seu sorriso, sua segurança e a capacidade de mastigar bem. Os implantes dentários substituem as raízes dos dentes perdidos e servem de apoio para dentes artificiais fixos/próteses. Cada tratamento é planejado de acordo com as necessidades do paciente, buscando devolver função, conforto e estética ao sorriso.",
  },
  {
    section: "tratamento-cirurgia-guiada",
    name: "Cirurgia Guiada para Implantes Dentários",
    description:
      "Tecnologia que permite planejar a posição dos implantes por meio de exames e planejamento digital. Com o auxílio de um guia cirúrgico personalizado, a instalação dos implantes é realizada com maior previsibilidade e precisão, de acordo com as características de cada caso.",
    videoHighlight: {
      videoId: "tecnologia-implantes",
      startSeconds: 122,
      label: "Ver na TV • 02:02",
    },
  },
  {
    section: "tratamento-enxerto-osseo",
    name: "Enxerto Ósseo e Regeneração Óssea",
    description:
      "Procedimentos que têm como objetivo recuperar ou aumentar o volume ósseo da região onde há perda de osso, criando melhores condições para a instalação de implantes dentários. O planejamento é individualizado e pode envolver diferentes técnicas de enxertia, de acordo com a necessidade de cada paciente.",
  },
  {
    section: "tratamento-escaneamento",
    name: "Escaneamento Intraoral 3D",
    description:
      "Com uma pequena câmera, capturamos imagens dos dentes e da gengiva, criando um modelo digital em 3D da sua boca. O procedimento é rápido, confortável e, em muitos casos, substitui as moldagens tradicionais com massa, proporcionando mais precisão e agilidade no planejamento dos tratamentos.",
    videoHighlight: {
      videoId: "tecnologia-implantes",
      startSeconds: 236,
      label: "Ver na TV • 03:56",
    },
  },
  {
    section: "tratamento-biomimetica",
    name: "Biomimética Odontológica",
    description:
      "Tratamentos que buscam devolver ao dente sua aparência e função natural, preservando ao máximo a estrutura saudável. Utilizamos materiais e técnicas modernas para restaurar os dentes de forma conservadora, respeitando suas características naturais.",
    clinicalCase: {
      title: "Caso clínico • Recuperação dental",
      badge: "Caso real • 5 etapas",
      steps: [
        {
          shortLabel: "Caso inicial",
          title: "Caso inicial",
          description: "Dente com grande destruição coronal.",
          imageSrc: "/gilvan/casos/biomimetica-01.webp",
        },
        {
          shortLabel: "Limpeza",
          title: "Limpeza e remoção da cárie",
          description: "Limpeza e remoção de tecido infectado e cariado sob isolamento absoluto.",
          imageSrc: "/gilvan/casos/biomimetica-02.webp",
        },
        {
          shortLabel: "Biobase",
          title: "Biobase e preparo cavitário",
          description: "Biobase e preparo cavitário preservando ao máximo a estrutura dental.",
          imageSrc: "/gilvan/casos/biomimetica-03.webp",
        },
        {
          shortLabel: "Scanner 3D",
          title: "Escaneamento digital 3D",
          description: "Escaneamento digital para confecção de coroa em porcelana.",
          imageSrc: "/gilvan/casos/biomimetica-04.webp",
        },
        {
          shortLabel: "Resultado",
          title: "Coroa de porcelana cimentada",
          description:
            "Coroa de porcelana cimentada, reabilitando o dente e devolvendo a função mastigatória.",
          imageSrc: "/gilvan/casos/biomimetica-05.webp",
        },
      ],
    },
  },
  {
    section: "tratamento-facetas",
    name: "Facetas e Lentes de Contato em Porcelana",
    description:
      "Lâminas finas de porcelana, feitas sob medida, que recobrem a parte da frente dos dentes e permitem melhorar sua cor, formato e proporção. O planejamento é individualizado para alcançar um sorriso harmônico e natural, sempre respeitando as características de cada paciente.",
    videoHighlight: {
      videoId: "bruxismo-esporte",
      startSeconds: 378,
      label: "Ver na TV • 06:18",
    },
  },
  {
    section: "tratamento-periodontia",
    name: "Periodontia e Saúde da Gengiva",
    description:
      "Tratamentos para prevenir e cuidar de problemas que afetam a gengiva e o osso que sustentam os dentes. Sangramento, mau hálito, inchaço e retração gengival podem ser sinais de doenças periodontais. O diagnóstico e o tratamento adequados ajudam a preservar seus dentes e manter a saúde bucal.",
    videoHighlight: {
      videoId: "prevencao-gengiva",
      startSeconds: 402,
      label: "Ver na TV • 06:42",
    },
  },
  {
    section: "tratamento-preventiva",
    name: "Odontologia Integrada e Preventiva",
    description:
      "Cuidar da saúde bucal é também prevenir problemas antes que eles apareçam. Realizamos consultas de rotina, limpeza profissional, aplicação de flúor e orientações de higiene bucal. O acompanhamento periódico permite identificar precocemente cáries e outras alterações, ajudando a manter dentes e gengivas saudáveis.",
    videoHighlight: {
      videoId: "prevencao-gengiva",
      startSeconds: 268,
      label: "Ver na TV • 04:28",
    },
  },
  {
    section: "tratamento-siso",
    name: "Cirurgia de Siso",
    description:
      "A extração dos dentes do siso pode ser necessária quando eles estão mal posicionados, causam dor, inflamação ou prejudicam os dentes vizinhos. A avaliação clínica e os exames de imagem permitem planejar a cirurgia com segurança e definir a melhor abordagem para cada paciente.",
    videoHighlight: {
      videoId: "bruxismo-esporte",
      startSeconds: 198,
      label: "Ver na TV • 03:18",
    },
  },
  {
    section: "tratamento-restauracoes",
    name: "Restaurações Dentárias",
    description:
      "Recuperamos dentes danificados por cáries, fraturas ou desgastes, devolvendo sua forma, função e aparência natural. Utilizamos materiais estéticos e técnicas adequadas para cada caso, preservando ao máximo a estrutura saudável do dente.",
  },
  {
    section: "tratamento-canal",
    name: "Tratamento de Canal (Endodontia)",
    description:
      "Tratamento indicado quando a parte interna do dente (polpa) está inflamada ou infectada. O objetivo é eliminar a infecção, aliviar a dor e preservar o dente natural. O procedimento é realizado por especialistas em Endodontia que atuam em parceria com nossa clínica, garantindo atendimento especializado e integrado.",
  },
  {
    section: "tratamento-ortodontia",
    name: "Ortodontia",
    description:
      "Tratamentos para corrigir o alinhamento dos dentes e melhorar a mordida, contribuindo para um sorriso mais harmônico e funcional. Oferecemos opções de aparelhos ortodônticos tradicionais e alinhadores transparentes, que movimentam os dentes de forma gradual e discreta. Os tratamentos são realizados por ortodontistas parceiros da clínica, com planejamento individualizado para cada paciente.",
    videoHighlight: {
      videoId: "tecnologia-implantes",
      startSeconds: 340,
      label: "Ver na TV • 05:40",
    },
  },
];
