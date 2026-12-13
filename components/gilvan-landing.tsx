"use client";

import {
  gilvan,
  gilvanAddress,
  gilvanMapUrl,
  gilvanMediaVideos,
  gilvanServices,
} from "@/data/gilvan";
import { getSaoPauloYear } from "@/lib/sao-paulo-year";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Instagram,
  MapPin,
  MessageCircle,
  Microscope,
  Phone,
  Play,
  Quote,
  Scan,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { MediaShowcase, type MediaShowcaseHandle } from "./media-showcase";
import { MobileNav } from "./mobile-nav";
import { Reveal } from "./reveal";
import { ServicesAccordion } from "./services-accordion";

const navLinks: [string, string][] = [
  ["Início", "#inicio"],
  ["Tratamentos", "#tratamentos"],
  ["A Clínica", "#clinica"],
  ["Sobre o Dr.", "#sobre"],
  ["Na Mídia", "#midia"],
  ["Depoimentos", "#depoimentos"],
  ["Contato", "#contato"],
];

const benefits = [
  {
    title: "Escaneamento 3D Digital",
    text: "Mapeamento óptico instantâneo sem moldagens com massinha ou enjoo.",
    icon: Scan,
  },
  {
    title: "Consultório com TV no Teto",
    text: "Ambiente relaxante com tela panorâmica para seu total conforto.",
    icon: Tv,
  },
  {
    title: "Odontologia Biomimética",
    text: "Preservação máxima da estrutura dental natural sem desgastes excessivos.",
    icon: Microscope,
  },
];

const qualifications = [
  ...gilvan.specialties.map((specialty) => `Especialista em ${specialty}`),
  `Pós-graduando em ${gilvan.postgraduate}`,
];

const aboutQualifications = [
  `Cirurgião-dentista desde ${gilvan.practiceSince}`,
  ...qualifications,
  ...gilvan.additionalFormation,
];

function subscribeToYear(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}

const reasons = [
  {
    title: "Diagnóstico Digital 3D",
    text: "Tecnologia de ponta para planejar cada etapa com precisão.",
    icon: Microscope,
  },
  {
    title: "Conforto Incomparável",
    text: "TV no teto e poltrona ergonômica pensadas para quem busca tranquilidade.",
    icon: Sparkles,
  },
  {
    title: "Preservação Biológica",
    text: "Filosofia biomimética: recriar a função natural preservando o dente sadio.",
    icon: ShieldCheck,
  },
  {
    title: "Explicação Detalhada",
    text: "O Dr. Gilvan explica cada fase do tratamento e esclarece dúvidas antes de seguir.",
    icon: UsersRound,
  },
  {
    title: "Acompanhamento Próximo",
    text: "Cuidado humanizado e equipe dedicada antes, durante e após o tratamento.",
    icon: HeartHandshake,
  },
];

const googleReviewsUrl =
  "https://www.google.com/search?q=dr+gilvan+salvadori#lrd=0x94ce039056fb58bd:0xec88531f680cd3b4,1,,,,";

// Curadoria das melhores avaliações reais do Google, ordenadas por equilíbrio visual
const topReviews = [
  {
    name: "Luis Antonio Valente Traslatti",
    detail: "Paciente há 18 anos • Google",
    badge: "Implantes • 18 Anos",
    text: "Já fazem 18 anos que conheço o Dr Gilvan, um excelente profissional de ótima qualidade e só tenho a elogiar o seu serviço. Cobra preços justos e apresenta serviços de primeira linha. Se você precisa de implantes com alguém de qualidade e de alta confiança e conhecimento, indico o Dr Gilvan.",
  },
  {
    name: "Erika Moura Pereira",
    detail: "Paciente há mais de 20 anos • 12 avaliações",
    badge: "Calma & Prevenção",
    text: "O Dr. Gilvan me acompanha há mais de 20 anos. Ir ao dentista sempre foi algo que me causava incômodo, mas, depois que comecei a me consultar com ele, passamos a trabalhar com prevenção. O Dr. Gilvan transmite muita calma e paciência, o que faz toda a diferença para mim.",
  },
  {
    name: "Adriana Teles Faria",
    detail: "7 avaliações • 14 fotos no Google",
    badge: "Estética Natural",
    text: "Minha experiência foi excelente, secretária muito simpática, espaço agradável, fui muito bem atendida pelo Dr. Gilvan, profissional maravilhoso. O trabalho que ele fez ficou perfeito, foi troca de um pivô, o dente ficou tão lindo que parece verdadeiro, muito obrigado Dr Gilvan.",
  },
  {
    name: "Angela Rodrigues",
    detail: "5 avaliações • 6 fotos no Google",
    badge: "Cirurgia & Pontualidade",
    text: "Dr. Gilvan é um ótimo dentista, excelente cirurgião, bastante calmo, atencioso, sempre pontual sem atraso em seus atendimentos, está bem localizado em uma ótima sala, bem organizada, limpa e pra completar tem a Lourdes sua assistente que sempre nos recepciona com um lindo sorriso no rosto.",
  },
  {
    name: "Vladimir Souza",
    detail: "Local Guide • 5 avaliações • 3 fotos",
    badge: "Explicação Detalhada",
    text: "Dr. Gilvan estou muito satisfeito com seu trabalho de odontologia, porque é um doutor detalhista, gosta de explicar sobre o tratamento a ser feito para que nós pacientes tenhamos segurança do seu trabalho. Isso é muito importante.",
  },
  {
    name: "Fátima Marinelli",
    detail: "Paciente há anos • Google",
    badge: "Implante & Cuidado",
    text: "Nestes anos todos que sou paciente do dr Gilvan, desde o implante até uma simples limpeza semestral, só tenho que agradecer o profissionalismo, competência, acolhimento e empatia. Foi um anjo que surgiu no meu caminho e me devolveu a alegria de sorrir.",
  },
  {
    name: "Raquel Silva",
    detail: "Local Guide • 21 avaliações no Google",
    badge: "Implantes sem Dor",
    text: "Profissional excepcional, fiz dois implantes foi tudo ótimo, sem dor, sem inchaço, recomendo.",
  },
  {
    name: "Nelson Paz",
    detail: "7 avaliações no Google",
    badge: "Periodontia",
    text: "Parabéns pelo trabalho! Sempre fazendo trabalhos excepcionais! Se não fosse por você eu teria perdido os dentes, pois entrei com problema de muito sangramento e hoje não tenho mais nada.",
  },
  {
    name: "Giulia Baraçal",
    detail: "7 avaliações • 3 fotos no Google",
    badge: "Conforto do Paciente",
    text: "O Dr Gilvan é muito atencioso e cuidadoso do início ao fim. Indico para todos que eu conheço!! O consultório é 100% pensado no conforto do paciente 😁",
  },
];

export function GilvanLanding({ initialYear }: { initialYear: number }) {
  const year = useSyncExternalStore(subscribeToYear, getSaoPauloYear, () => initialYear);
  const yearsOfPractice = year - gilvan.practiceSince;
  const whatsappUrl = createWhatsAppUrl(
    gilvan.whatsapp,
    "Olá Dr. Gilvan! Conheci o seu consultório pelo site e gostaria de agendar uma consulta de avaliação em Santos.",
  );
  const clinicBenefits = [
    ...benefits,
    {
      title: `${gilvan.cro} • Cooperado`,
      text: `${yearsOfPractice} anos de experiência em odontologia.`,
      icon: BadgeCheck,
    },
  ];

  // Referência para controlar o player de vídeos pelos atalhos da página
  const mediaShowcaseRef = useRef<MediaShowcaseHandle | null>(null);

  const handleWatchVideo = (videoId: string, startSeconds = 0) => {
    mediaShowcaseRef.current?.playAt(videoId, startSeconds);
    const playerEl = document.getElementById("midia-player") ?? document.getElementById("midia");
    playerEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Estado do Carrossel de Depoimentos com suporte responsivo preciso
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Detecta a quantidade de cards por visualização sem quebrar o layout
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, topReviews.length - visibleCount);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <>
      {/* 1. HEADER NO ESTILO LUMINA (WHITE GLASSMORPHISM) */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="container-site flex h-[76px] items-center justify-between">
          <a href="#inicio" className="group flex items-center gap-3" aria-label={`${gilvan.name}, início`}>
            <span className="grid size-10 place-items-center rounded-full bg-primary text-white transition-transform group-hover:-rotate-6">
              <Sparkles className="size-4" strokeWidth={2} />
            </span>
            <span className="leading-none">
              <strong className="block text-[15px] font-extrabold tracking-[-0.03em] text-navy">
                Dr. Gilvan Salvadori Ferro
              </strong>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.19em] text-muted">
                {gilvan.cro} • Santos
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Navegação principal">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-[13px] font-bold text-ink/75 transition-colors hover:text-primary"
              >
                {label}
              </a>
            ))}
          </nav>

          <a href={whatsappUrl} data-secao="header" target="_blank" rel="noreferrer" className="button-primary hidden lg:inline-flex">
            Agendar avaliação <ArrowRight className="size-4" />
          </a>
          <MobileNav whatsappUrl={whatsappUrl} links={navLinks} />
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION NO ESTILO LUMINA (COM FOTO LIVRE DO DR. GILVAN EM BANNER.PNG) */}
        <section id="inicio" className="relative overflow-hidden bg-ice pt-[76px]">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />

          <div className="container-site grid min-h-[730px] items-center gap-6 py-9 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
            {/* Coluna Texto */}
            <div className="relative z-10 max-w-[640px] sm:pt-4 lg:pt-0">
              <p className="eyebrow">Odontologia Digital & Reabilitação • Santos</p>
              <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.052em] text-navy sm:text-5xl lg:text-[3.25rem] xl:text-[3.8rem]">
                {gilvan.title}
              </h1>
              <div className="mt-5 max-w-lg space-y-3 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                <p>
                  Cirurgião-dentista desde {gilvan.practiceSince} ({gilvan.cro}).
                </p>
                <ul className="grid gap-1 text-sm font-semibold leading-5 text-navy sm:text-base sm:leading-6">
                  {qualifications.map((qualification) => (
                    <li key={qualification} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
                      {qualification}
                    </li>
                  ))}
                </ul>
                <p>
                  Atendimento em Implantes Dentários, Próteses, Estética Dental, Periodontia, Odontologia Preventiva e Mais.
                </p>
                <p className="text-sm italic leading-6 sm:text-base">
                  Na primeira consulta, avaliamos seu caso e indicamos o tratamento adequado.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappUrl} data-secao="hero" target="_blank" rel="noreferrer" className="button-primary min-h-14 px-6">
                  <MessageCircle className="size-5" /> Agendar avaliação
                </a>
                <a href="#tratamentos" className="button-secondary min-h-14 px-6">
                  Conheça os tratamentos <ArrowDownRight className="size-4" />
                </a>
              </div>

              {/* Social Proof Lumina Style */}
              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-ink/75">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span>
                  <strong>Avaliação 5.0 no Google</strong>
                </span>
              </div>
            </div>

            {/* Coluna Visual: Dr. Gilvan Recortado Livre em banner.png com Halos Lumina */}
            <div className="hero-visual relative mx-auto flex h-[480px] w-full max-w-[560px] items-end justify-center sm:h-[560px] lg:h-[640px]">
              {/* Halos e órbitas sutis Lumina */}
              <div className="tooth-halo" aria-hidden="true" />
              <div className="tooth-ring tooth-ring-outer" aria-hidden="true" />
              <div className="tooth-ring tooth-ring-inner" aria-hidden="true" />

              {/* Foto Livre do Dr. Gilvan - Sem Moldura ou Card Box */}
              <div className="relative z-10 h-full w-full max-w-[460px]">
                <Image
                  src={gilvan.portrait}
                  alt="Dr. Gilvan Salvadori Ferro - Cirurgião-Dentista"
                  fill
                  preload
                  unoptimized
                  className="object-contain object-bottom drop-shadow-[0_20px_35px_rgba(16,42,69,0.18)]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Floating Badge Lumina 1 (Topo Esquerdo) */}
              <div className="absolute left-0 top-12 z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-white bg-white/90 p-3 shadow-soft backdrop-blur">
                <span className="grid size-9 place-items-center rounded-xl bg-ice text-primary">
                  <Scan className="size-4" />
                </span>
                <span>
                  <strong className="block text-xs font-extrabold text-navy">Escaneamento 3D</strong>
                  <span className="text-[11px] text-muted">Sem moldagem de massinha</span>
                </span>
              </div>

              {/* Floating Badge Lumina 2 (Base Direita) */}
              <div className="absolute bottom-6 right-0 z-20 flex items-center gap-3 rounded-2xl border border-white bg-white/90 p-3.5 pr-5 shadow-soft backdrop-blur sm:bottom-12 sm:right-2">
                <span className="grid size-10 place-items-center rounded-xl bg-ice text-primary">
                  <Tv className="size-5" />
                </span>
                <span>
                  <strong className="block text-xs font-extrabold text-navy">TV no Teto</strong>
                  <span className="text-[11px] text-muted">Conforto total no atendimento</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FAIXA DE BENEFÍCIOS (ESTILO LUMINA) */}
        <section id="diferenciais" aria-label="Diferenciais" className="border-b border-line bg-white">
          <div className="container-site grid sm:grid-cols-2 lg:grid-cols-4">
            {clinicBenefits.map(({ title, text, icon: Icon }, index) => (
              <div
                key={title}
                className={`flex gap-4 py-7 sm:px-6 lg:py-9 ${index !== 0 ? "lg:border-l lg:border-line" : ""
                  }`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ice text-primary">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-navy">{title}</h2>
                  <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. TRATAMENTOS COM ACCORDION (ESTILO LUMINA) */}
        <section id="tratamentos" className="section-space bg-canvas">
          <div className="container-site">
            <Reveal>
              <div className="mb-8">
                <h2 className="section-title">Tratamentos odontológicos</h2>
                <p className="mt-4 max-w-[64ch] leading-7 text-muted">
                  Conheça os tratamentos do consultório. Na primeira consulta, o Dr. Gilvan
                  avalia seu caso e explica quais opções fazem sentido para você.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-14">
              <Reveal>
                <ServicesAccordion
                  services={gilvanServices}
                  whatsappUrl={whatsappUrl}
                  onWatchVideo={handleWatchVideo}
                />
              </Reveal>

              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <aside className="relative overflow-hidden rounded-[28px] bg-navy p-7 text-white md:p-9">
                  <div className="absolute -right-10 -top-10 size-40 rounded-full border border-white/10" />
                  <MessageCircle className="size-8 text-sky-300" />
                  <h3 className="mt-10 text-2xl font-extrabold tracking-[-0.03em]">
                    Dúvidas sobre o seu caso?
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-white/65">
                    A equipe pode esclarecer dúvidas sobre o atendimento e ajudar a marcar sua avaliação.
                  </p>
                  <a
                    href={whatsappUrl}
                    data-secao="duvidas"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-navy hover:bg-ice transition"
                  >
                    Falar com a equipe <ArrowRight className="size-4" />
                  </a>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. POR QUE NOS ESCOLHER (ESTILO LUMINA) */}
        <section className="section-space bg-white">
          <div className="container-site">
            <Reveal className="text-center">
              <p className="eyebrow justify-center">Nossos Pilares</p>
              <h2 className="section-title mx-auto mt-5 max-w-2xl">
                Confiança, precisão e respeito em cada etapa.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {reasons.map(({ title, text, icon: Icon }, index) => (
                <Reveal key={title}>
                  <article className="border-t border-line pt-6">
                    <span className="mb-8 flex items-center justify-between text-primary">
                      <Icon className="size-6" strokeWidth={1.6} />
                      <span className="text-[10px] font-extrabold text-muted/50">0{index + 1}</span>
                    </span>
                    <h3 className="font-extrabold text-navy">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. A CLÍNICA & ESTRUTURA COM FOTOS REAIS (ESTILO LUMINA) */}
        <section id="clinica" className="section-space overflow-hidden bg-ice/60">
          <div className="container-site grid items-center gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">Estrutura & Conforto</p>
              <h2 className="section-title mt-5">Um espaço planejado para o seu bem-estar.</h2>
              <p className="mt-6 leading-7 text-muted">
                Localizado no Boqueirão, em Santos, nosso consultório foi planejado para oferecer
                conforto, acolhimento e tecnologia em cada etapa do atendimento.
              </p>
              <p className="mt-4 leading-7 text-muted">
                Contamos com equipamentos modernos, recursos digitais e um ambiente cuidadosamente
                preparado para proporcionar uma experiência tranquila e segura.
              </p>
              <p className="mt-4 leading-7 text-muted">
                A tecnologia também está presente no planejamento dos tratamentos, com escaneamento
                intraoral 3D, que permite registrar dentes e gengivas digitalmente, substituindo as
                moldagens tradicionais em muitos casos.
              </p>
              <a
                href="#contato"
                className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:text-navy"
              >
                Conheça nossa localização <ArrowRight className="size-4" />
              </a>
            </Reveal>

            <Reveal>
              <div className="grid h-[460px] grid-cols-[1.15fr_.85fr] grid-rows-2 gap-3 sm:h-[560px] sm:gap-4">
                {/* Foto 1: TV no Teto */}
                <div className="relative row-span-2 overflow-hidden rounded-2xl sm:rounded-[28px]">
                  <Image
                    src="/gilvan/consultorio.webp"
                    alt="Consultório com TV no teto para relaxamento"
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 60vw, 35vw"
                  />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-navy/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    TV no Teto Relaxante
                  </span>
                </div>

                {/* Foto 2: Escaneamento 3D */}
                <div className="relative overflow-hidden rounded-2xl sm:rounded-[28px]">
                  <Image
                    src="/gilvan/escaneamento-3d.webp"
                    alt="Escaneamento intraoral digital 3D"
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 40vw, 25vw"
                  />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-navy/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    Escaneamento 3D
                  </span>
                </div>

                {/* Foto 3: Recepção */}
                <div className="relative overflow-hidden rounded-2xl sm:rounded-[28px]">
                  <Image
                    src="/gilvan/recepcao.webp"
                    alt="Recepção moderna do consultório"
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 40vw, 25vw"
                  />
                  <span className="absolute bottom-3 left-3 rounded-lg bg-navy/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    Recepção Acolhedora
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. FAIXA DE ESTATÍSTICAS (ESTILO LUMINA - BG PRIMARY) */}
        <section className="bg-primary py-12 text-white md:py-16">
          <div className="container-site grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            <div className="border-l border-white/25 pl-5">
              <strong className="block whitespace-nowrap text-3xl font-extrabold tracking-[-0.04em] lg:text-[1.45rem] xl:text-[1.85rem]">
                {yearsOfPractice} anos
              </strong>
              <span className="mt-2 block text-sm leading-snug text-white/75">
                de atuação em odontologia
              </span>
            </div>
            <div className="border-l border-white/25 pl-5">
              <strong className="block whitespace-nowrap text-3xl font-extrabold tracking-[-0.04em] lg:text-[1.45rem] xl:text-[1.85rem]">
                5.0 ★
              </strong>
              <span className="mt-2 block text-sm leading-snug text-white/75">
                nota máxima no Google Maps
              </span>
            </div>
            <div className="border-l border-white/25 pl-5">
              <strong className="block whitespace-nowrap text-3xl font-extrabold tracking-[-0.04em] lg:text-[1.45rem] xl:text-[1.85rem]">
                Fluxo Digital
              </strong>
              <span className="mt-2 block text-sm leading-snug text-white/75">
                escaneamento intraoral 3D
              </span>
            </div>
            <div className="border-l border-white/25 pl-5">
              <strong className="block whitespace-nowrap text-3xl font-extrabold tracking-[-0.04em] lg:text-[1.45rem] xl:text-[1.85rem]">
                Uniodonto
              </strong>
              <span className="mt-2 block text-sm leading-snug text-white/75">
                Cooperado (implantes e próteses)
              </span>
            </div>
            <div className="border-l border-white/25 pl-5 sm:col-span-2 lg:col-span-1">
              <strong className="block whitespace-nowrap text-3xl font-extrabold tracking-[-0.04em] lg:text-[1.45rem] xl:text-[1.85rem]">
                Petros
              </strong>
              <span className="mt-2 block text-sm leading-snug text-white/75">
                Credenciado (implantes)
              </span>
            </div>
          </div>
        </section>

        {/* 8. SOBRE O DR. GILVAN (BLOCO ÚNICO EDITORIAL + CREDENCIAMENTOS) */}
        <section id="sobre" className="section-space bg-white">
          <div className="container-site">
            <Reveal>
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="eyebrow">Responsável Técnico</p>
                  <h2 className="section-title mt-5 max-w-2xl">
                    Experiência, conhecimento e compromisso com a odontologia.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-muted">
                  Especialista em {gilvan.specialties.join(" e ")} e pós-graduando em {gilvan.postgraduate}.
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <article className="group grid items-center gap-8 overflow-hidden rounded-[32px] border border-line bg-ice/45 p-5 sm:p-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12 lg:p-10">
                {/* Foto cirúrgica do Dr. Gilvan */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-navy shadow-soft sm:aspect-[4/4.3]">
                  <Image
                    src="/gilvan/dr-gilvan-cirurgia.webp"
                    alt="Dr. Gilvan Salvadori Ferro em atendimento cirúrgico"
                    fill
                    unoptimized
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 440px"
                  />
                  <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur">
                    <BadgeCheck className="size-3.5 text-sky-300" aria-hidden="true" />
                    {gilvan.cro} • Desde {gilvan.practiceSince}
                  </span>
                </div>

                {/* Conteúdo Editorial Unificado */}
                <div className="px-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-primary shadow-sm">
                    {yearsOfPractice} anos de atuação em Santos
                  </span>

                  <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-navy sm:text-3xl">
                    Dr. Gilvan Salvadori Ferro
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-primary">
                    Cirurgião-dentista desde {gilvan.practiceSince} ({gilvan.cro})
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-[15px]">
                    O Dr. Gilvan se destaca pelo cuidado atencioso e por explicar cada etapa com
                    calma e clareza para que o paciente tenha total segurança em todas as decisões
                    clínicas.
                  </p>

                  {/* Formação & Especialidades */}
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {aboutQualifications.map((qualification) => (
                      <li
                        key={qualification}
                        className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2.5 text-xs font-bold text-navy"
                      >
                        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
                        {qualification}
                      </li>
                    ))}
                  </ul>

                  {/* CTAs */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      data-secao="sobre"
                      target="_blank"
                      rel="noreferrer"
                      className="button-primary"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Agendar avaliação
                    </a>
                    <button
                      type="button"
                      onClick={() => handleWatchVideo(gilvanMediaVideos[0].id, 0)}
                      className="button-secondary bg-white"
                    >
                      <Play className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                      Assistir entrevistas na TV
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Credenciamentos em destaque (Uniodonto & Petrobras) */}
            <Reveal className="mt-8">
              <div className="relative overflow-hidden rounded-[30px] bg-navy p-6 text-white shadow-soft sm:p-8 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 left-1/3 size-56 rounded-full border border-white/5"
                />

                <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-sky-300">
                      Convênios & Credenciamentos
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold tracking-[-0.025em] text-white sm:text-2xl">
                      Atendimento credenciado em Implantodontia e Prótese
                    </h3>
                  </div>
                  <a
                    href={whatsappUrl}
                    data-secao="credenciamentos"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300 transition hover:text-white"
                  >
                    Consultar cobertura pelo WhatsApp <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative mt-6 grid gap-4 md:grid-cols-2">
                  {gilvan.accreditations.map((accreditation) => (
                    <div
                      key={accreditation.name}
                      className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm transition hover:border-sky-300/40 hover:bg-white/[0.1]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-white shadow-sm">
                        <BadgeCheck className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-300">
                          {accreditation.label}
                        </span>
                        <strong className="mt-0.5 block text-base font-extrabold tracking-[-0.015em] text-white sm:text-lg">
                          {accreditation.name}
                          <span className="font-semibold text-white/75"> • {accreditation.area}</span>
                        </strong>
                        <p className="mt-1.5 text-sm leading-6 text-white/75">
                          {accreditation.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8B. VITRINE INTERATIVA NA MÍDIA (3 ENTREVISTAS RECORD TV - FACADE ZERO-BYTE LOAD) */}
        <section id="midia" className="section-space border-y border-line bg-ice/55">
          <div className="container-site">
            <Reveal>
              <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                  <p className="eyebrow">Dr. Gilvan na Mídia</p>
                  <h2 className="section-title mt-5 max-w-2xl">
                    Assista às entrevistas ao vivo na Record TV.
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-muted">
                  Tire suas dúvidas ouvindo o próprio Dr. Gilvan explicar como funcionam os
                  tratamentos digitais. Clique em um assunto específico abaixo do vídeo para pular
                  direto ao ponto.
                </p>
              </div>
            </Reveal>

            <MediaShowcase
              ref={mediaShowcaseRef}
              videos={gilvanMediaVideos}
              whatsappNumber={gilvan.whatsapp}
            />
          </div>
        </section>

        {/* 9. DEPOIMENTOS EM CARROSSEL INTERATIVO ROBUSTO (SEM RESPOSTAS, SEM BUGS) */}
        <section id="depoimentos" className="section-space bg-canvas">
          <div className="container-site">
            <Reveal className="text-center">
              <p className="eyebrow justify-center">Avaliações do Google</p>
              <h2 className="section-title mx-auto mt-5 max-w-2xl">
                Cuidado percebido por quem passa por aqui.
              </h2>
              <p className="mt-3 text-base text-muted max-w-xl mx-auto">
                Confira o que pacientes reais dizem sobre a atenção, o conforto do consultório e os
                resultados dos tratamentos com o Dr. Gilvan.
              </p>
            </Reveal>

            {/* Carrossel Interativo Sem Buracos */}
            <div className="relative mt-14">
              <div className="-my-4 overflow-hidden py-4">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateX(-${currentSlide * (100 / visibleCount)}%)`,
                  }}
                >
                  {topReviews.map((testimonial, idx) => (
                    <div
                      key={idx}
                      className="flex-shrink-0 px-2.5 sm:px-3"
                      style={{ width: `${100 / visibleCount}%` }}
                    >
                      <blockquote className="flex h-full min-h-[260px] flex-col justify-between rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_24px_-12px_rgba(12,41,69,0.12)] sm:p-7">
                        <div>
                          <div className="flex items-center justify-between">
                            <Quote className="size-7 text-primary" />
                            <div className="flex items-center gap-1">
                              <span className="flex text-amber-400" aria-label="5 estrelas">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star key={star} className="size-3.5 fill-current" />
                                ))}
                              </span>
                              <span className="ml-1 text-[11px] font-bold text-muted">5.0</span>
                            </div>
                          </div>

                          <p className="mt-5 text-[14px] sm:text-[15px] leading-relaxed text-ink">
                            “{testimonial.text}”
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                          <div className="min-w-0">
                            <strong className="block truncate text-sm font-bold text-navy">
                              {testimonial.name}
                            </strong>
                            <span className="block truncate text-[11px] text-muted">{testimonial.detail}</span>
                          </div>
                          {testimonial.badge && (
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-ice px-2.5 py-0.5 text-[10px] font-bold text-primary">
                              {testimonial.badge}
                            </span>
                          )}
                        </div>
                      </blockquote>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botões de Navegação do Carrossel */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Avaliação anterior"
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-navy shadow-sm transition hover:bg-ice hover:text-primary active:scale-95"
                >
                  <ChevronLeft className="size-5" />
                </button>

                {/* Indicadores de bolinha (Dots) sincronizados com o número real de páginas */}
                <div className="flex gap-2">
                  {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentSlide(i)}
                      aria-label={`Ir para avaliação ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all ${currentSlide === i ? "w-8 bg-primary" : "w-2.5 bg-line hover:bg-muted/40"
                        }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Próxima avaliação"
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-navy shadow-sm transition hover:bg-ice hover:text-primary active:scale-95"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>

              <div className="mt-7 text-center">
                <a
                  href={googleReviewsUrl}
                  data-secao="avaliacoes-google"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-extrabold text-navy shadow-sm transition hover:border-primary hover:text-primary"
                >
                  Ver todas as avaliações no Google <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 10. BANNER CTA (ESTILO LUMINA - NAVY ROUNDED BOX) */}
        <section className="px-4 pb-4 sm:px-6 sm:pb-6">
          <Reveal>
            <div className="container-site relative overflow-hidden rounded-[32px] bg-navy px-6 py-14 text-white sm:px-12 md:py-20">
              <div className="absolute -right-20 -top-32 size-80 rounded-full border border-white/10" />
              <div className="absolute -bottom-32 right-28 size-72 rounded-full border border-white/10" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-300">
                    Seu próximo passo
                  </p>
                  <h2 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl md:text-5xl">
                    Pronto para recuperar a segurança e o prazer de sorrir?
                  </h2>
                  <p className="mt-4 max-w-xl leading-7 text-white/65">
                    Converse com a nossa equipe no WhatsApp e agende uma avaliação com o Dr. Gilvan
                    Salvadori Ferro no Boqueirão, Santos.
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  data-secao="cta-final"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-extrabold text-navy transition hover:bg-ice"
                >
                  <MessageCircle className="size-5" /> Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 11. CONTATO E LOCALIZAÇÃO (ESTILO LUMINA) */}
        <section id="contato" className="section-space bg-white">
          <div className="container-site grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">Contato e localização</p>
              <h2 className="section-title mt-5">Estamos no Boqueirão, em Santos.</h2>
              <p className="mt-5 max-w-md leading-7 text-muted">
                Fácil acesso na Av. Conselheiro Nébias, com total comodidade e segurança. Será um
                prazer receber você.
              </p>
              <div className="mt-9 space-y-6">
                <ContactRow icon={MapPin} title="Endereço" lines={[gilvanAddress]} />
                <ContactRow
                  icon={Phone}
                  title="Telefone & WhatsApp"
                  lines={[`WhatsApp: ${gilvan.whatsappDisplay}`]}
                >
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Telefones fixos:{" "}
                    {gilvan.phones.map((landline, idx) => (
                      <span key={landline.href}>
                        {idx > 0 && " • "}
                        <a
                          href={`tel:${landline.href}`}
                          data-secao={`telefone-fixo-${idx + 1}`}
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          {landline.display}
                        </a>
                      </span>
                    ))}
                  </p>
                </ContactRow>
                <ContactRow icon={Clock3} title="Horários" lines={gilvan.hours} />
                <ContactRow icon={Instagram} title="Instagram">
                  <a
                    href={gilvan.instagramUrl}
                    data-secao="instagram"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-sm leading-6 text-primary underline underline-offset-2"
                  >
                    {gilvan.instagram}
                  </a>
                </ContactRow>
              </div>
            </Reveal>

            <Reveal>
              <div className="flex h-full min-h-[450px] flex-col overflow-hidden rounded-[30px] border border-line bg-white shadow-soft">
                <div className="relative min-h-[340px] flex-1 bg-ice">
                  <iframe
                    title="Mapa interativo do consultório Dr. Gilvan Salvadori Ferro — Unique Offices, Boqueirão, Santos"
                    src="https://maps.google.com/maps?ll=-23.9654171,-46.3233438&z=16&t=m&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-full min-h-[340px] w-full border-0"
                  />
                </div>
                <div className="flex flex-col gap-3 border-t border-line bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-primary text-white">
                      <MapPin className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <strong className="block text-sm font-extrabold text-navy">
                        Unique Offices • {gilvan.neighborhood}, {gilvan.city}
                      </strong>
                      <span className="block text-xs text-muted">{gilvan.street}</span>
                    </div>
                  </div>
                  <a
                    href={gilvanMapUrl}
                    data-secao="mapa"
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary shrink-0 bg-white px-4 py-2.5 text-xs"
                  >
                    Abrir rotas no Maps <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 12. FOOTER (ESTILO LUMINA) */}
      <footer className="bg-navy py-10 text-white">
        <div className="container-site flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xl font-extrabold tracking-[-0.03em]">{gilvan.name}</p>
            <p className="mt-2 text-xs text-white/50">
              Implantodontia, Biomimética e Odontologia Digital no Boqueirão • Santos/SP.
            </p>
          </div>
          <div className="text-xs text-white/45 sm:text-right">
            <p>© {year} {gilvan.name} • {gilvan.cro}</p>
            <p className="mt-1">
              Atendimento humanizado com hora marcada •{" "}
              <Link
                href="/politica-de-privacidade"
                className="text-white/75 underline underline-offset-2 transition hover:text-white"
              >
                Política de Privacidade
              </Link>
            </p>
          </div>
        </div>
      </footer>

      {/* 13. WHATSAPP FLUTUANTE (ESTILO LUMINA) */}
      <a
        href={whatsappUrl}
        data-secao="flutuante"
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <MessageCircle className="size-6" fill="currentColor" strokeWidth={1.5} />
      </a>
    </>
  );
}

function ContactRow({
  icon: Icon,
  title,
  lines = [],
  children,
}: {
  icon: typeof MapPin;
  title: string;
  lines?: string[];
  children?: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ice text-primary">
        <Icon className="size-5" />
      </span>
      <div>
        <h3 className="text-sm font-extrabold text-navy">{title}</h3>
        {lines.map((line) => (
          <p key={line} className="mt-1 text-sm leading-6 text-muted">
            {line}
          </p>
        ))}
        {children}
      </div>
    </div>
  );
}
