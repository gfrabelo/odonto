"use client";

import type { MediaVideo } from "@/data/gilvan";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight, Clock3, MessageCircle, Play, Sparkles, Tv } from "lucide-react";
import Image from "next/image";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export type MediaShowcaseHandle = {
  playAt: (videoId: string, startSeconds?: number) => void;
};

type MediaShowcaseProps = {
  videos: MediaVideo[];
  whatsappNumber: string;
};

export const MediaShowcase = forwardRef<MediaShowcaseHandle, MediaShowcaseProps>(
  function MediaShowcase({ videos, whatsappNumber }, ref) {
    const [activeVideoId, setActiveVideoId] = useState<string>(videos[0]?.id ?? "");
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const playerStageRef = useRef<HTMLDivElement | null>(null);
    const pendingSeekRef = useRef<number | null>(null);

    const activeVideo = videos.find((v) => v.id === activeVideoId) ?? videos[0];

    const scrollToPlayerIfNeeded = () => {
      const el = playerStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 84 || rect.bottom > window.innerHeight) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const startPlayback = (videoId: string, startSeconds = 0) => {
      const isSameMountedVideo = videoId === activeVideoId && isPlaying && videoRef.current;

      if (isSameMountedVideo && videoRef.current) {
        videoRef.current.currentTime = startSeconds;
        setCurrentTime(startSeconds);
        void videoRef.current.play().catch(() => {});
        scrollToPlayerIfNeeded();
        return;
      }

      pendingSeekRef.current = startSeconds;
      setCurrentTime(startSeconds);
      setActiveVideoId(videoId);
      setIsPlaying(true);
      scrollToPlayerIfNeeded();
    };

    const selectEpisodePreview = (videoId: string) => {
      if (videoId === activeVideoId) {
        if (!isPlaying) {
          startPlayback(videoId, 0);
        } else {
          scrollToPlayerIfNeeded();
        }
        return;
      }
      // Se o paciente já estava assistindo, já inicia o próximo episódio direto no clique
      if (isPlaying) {
        startPlayback(videoId, 0);
      } else {
        pendingSeekRef.current = null;
        setCurrentTime(0);
        setActiveVideoId(videoId);
        scrollToPlayerIfNeeded();
      }
    };

    useImperativeHandle(ref, () => ({
      playAt: (videoId: string, startSeconds = 0) => {
        startPlayback(videoId, startSeconds);
      },
    }));

    if (!activeVideo) return null;

    const contextualWhatsappUrl = createWhatsAppUrl(whatsappNumber, activeVideo.whatsappContext);

    // Identifica o capítulo atual com base no progresso do vídeo
    let activeChapterIndex = -1;
    if (isPlaying) {
      for (let i = activeVideo.chapters.length - 1; i >= 0; i--) {
        if (currentTime >= activeVideo.chapters[i].time - 1) {
          activeChapterIndex = i;
          break;
        }
      }
    }

    return (
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start lg:gap-10">
        {/* COLUNA PRINCIPAL: PLAYER FACADE + CAPÍTULOS CLICÁVEIS */}
        <div
          id="midia-player"
          className="overflow-hidden rounded-[28px] border border-line bg-white p-3.5 shadow-soft sm:p-5"
        >
          {/* Palco 16:9: Carrega 0 bytes de vídeo até o clique (Facade Pattern) */}
          <div
            ref={playerStageRef}
            className="relative aspect-video w-full scroll-mt-24 overflow-hidden rounded-[20px] bg-navy"
          >
            {isPlaying ? (
              <video
                key={activeVideo.id}
                ref={videoRef}
                src={activeVideo.videoSrc}
                poster={activeVideo.posterSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  if (pendingSeekRef.current !== null && pendingSeekRef.current > 0) {
                    e.currentTarget.currentTime = pendingSeekRef.current;
                    pendingSeekRef.current = null;
                  }
                  void e.currentTarget.play().catch(() => {});
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                className="h-full w-full object-contain bg-black"
              >
                Seu navegador não suporta a reprodução de vídeo.
              </video>
            ) : (
              <button
                type="button"
                onClick={() => startPlayback(activeVideo.id, 0)}
                aria-label={`Assistir entrevista: ${activeVideo.title}`}
                className="group relative block h-full w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Image
                  src={activeVideo.posterSrc}
                  alt={`Dr. Gilvan Salvadori Ferro em entrevista na Record TV — ${activeVideo.shortTitle}`}
                  fill
                  unoptimized
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 760px"
                />
                {/* Gradiente sutil apenas para contraste dos selos e botão play */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/15 to-navy/25 transition-opacity group-hover:via-navy/25" />

                {/* Selo Superior Esquerdo: Programa de TV */}
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm backdrop-blur sm:left-4 sm:top-4">
                  <Tv className="size-3.5 text-sky-300" aria-hidden="true" />
                  {activeVideo.program}
                </span>

                {/* Selo Superior Direito: Duração */}
                <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur sm:right-4 sm:top-4">
                  <Clock3 className="size-3 text-sky-300" aria-hidden="true" />
                  {activeVideo.durationLabel}
                </span>

                {/* Botão Central de Play */}
                <span className="absolute inset-0 grid place-items-center">
                  <span className="relative grid size-16 place-items-center rounded-full bg-primary text-white shadow-[0_14px_35px_rgba(23,105,170,0.55)] ring-8 ring-white/25 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-navy sm:size-20">
                    <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
                  </span>
                </span>

                {/* Chamada discreta no rodapé da capa */}
                <span className="absolute bottom-3.5 right-3.5 hidden rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-navy shadow-sm sm:inline-flex sm:items-center sm:gap-1.5">
                  Clique para assistir com áudio
                </span>
              </button>
            )}
          </div>

          {/* DETALHES DO EPISÓDIO ATIVO + ATALHOS DE CAPÍTULOS */}
          <div className="px-1.5 pb-1 pt-5 sm:px-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ice px-3 py-1 text-xs font-extrabold text-primary">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {activeVideo.tag}
              </span>
              <span className="text-xs font-semibold text-muted">
                Entrevista completa • {activeVideo.durationLabel} min
              </span>
            </div>

            <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-[-0.025em] text-navy sm:text-2xl">
              {activeVideo.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">{activeVideo.description}</p>

            {/* Pílulas de Capítulos: Ir direto ao assunto */}
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-muted">
                Ir direto ao assunto neste vídeo:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeVideo.chapters.map((chapter, idx) => {
                  const isCurrentChapter = activeChapterIndex === idx;
                  return (
                    <button
                      key={chapter.time}
                      type="button"
                      onClick={() => startPlayback(activeVideo.id, chapter.time)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition active:scale-[0.98] ${
                        isCurrentChapter
                          ? "border-primary bg-primary text-white shadow-sm"
                          : "border-line bg-canvas text-navy hover:border-primary hover:bg-ice hover:text-primary"
                      }`}
                    >
                      <Play className="size-3 fill-current opacity-85" aria-hidden="true" />
                      <span className={isCurrentChapter ? "text-sky-200" : "text-primary"}>
                        {chapter.timeLabel}
                      </span>
                      <span>{chapter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rodapé de Conversão Contextual */}
            <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-ice/70 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold leading-5 text-navy sm:text-[13px]">
                Identificou-se com algum tema da entrevista? Tire dúvidas direto com a equipe.
              </p>
              <a
                href={contextualWhatsappUrl}
                data-secao={`midia-${activeVideo.id}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-navy"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Agendar avaliação <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* COLUNA LATERAL: PLAYLIST DAS 3 PARTICIPAÇÕES NA RECORD TV (STICKY NO DESKTOP) */}
        <aside className="flex flex-col gap-3.5 lg:sticky lg:top-28 lg:self-start">
          <div className="px-1 pb-1">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-navy">
              3 Participações no Balanço Geral
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted">
              Escolha o tema abaixo para assistir à entrevista completa sem sair da página.
            </p>
          </div>

          {videos.map((video, index) => {
            const isSelected = video.id === activeVideo.id;
            return (
              <div
                key={video.id}
                className={`group rounded-[22px] border p-3.5 transition-all ${
                  isSelected
                    ? "border-primary bg-white shadow-soft ring-1 ring-primary/20"
                    : "border-line bg-white/80 hover:border-primary/50 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectEpisodePreview(video.id)}
                  className="flex w-full items-start gap-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {/* Miniatura 16:9 */}
                  <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-navy sm:w-32">
                    <Image
                      src={video.posterSrc}
                      alt={video.shortTitle}
                      fill
                      unoptimized
                      loading="lazy"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="140px"
                    />
                    <div className="absolute inset-0 bg-navy/25" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span
                        className={`grid size-8 place-items-center rounded-full transition ${
                          isSelected && isPlaying
                            ? "bg-primary text-white"
                            : "bg-white/95 text-navy group-hover:bg-primary group-hover:text-white"
                        }`}
                      >
                        <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {video.durationLabel}
                    </span>
                  </div>

                  {/* Texto do Card */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          isSelected ? "bg-primary text-white" : "bg-ice text-primary"
                        }`}
                      >
                        {index === 0 ? "Principal" : `Entrevista 0${index + 1}`}
                      </span>
                      {isSelected && isPlaying && (
                        <span className="text-[10px] font-extrabold text-primary">
                          • Reproduzindo
                        </span>
                      )}
                    </div>
                    <strong className="mt-1.5 line-clamp-2 block text-sm font-extrabold leading-snug text-navy group-hover:text-primary">
                      {video.shortTitle}
                    </strong>
                    <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">
                      {video.chapters.slice(0, 3).map((c) => c.label).join(" • ")}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </aside>
      </div>
    );
  },
);
