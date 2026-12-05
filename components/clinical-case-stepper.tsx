"use client";

import type { ClinicalCase } from "@/data/gilvan";
import { ChevronLeft, ChevronRight, Layers, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function ClinicalCaseStepper({
  clinicalCase,
  isVisible,
}: {
  clinicalCase: ClinicalCase;
  isVisible: boolean;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const steps = clinicalCase.steps;
  const activeStep = steps[stepIndex] ?? steps[0];
  const isLast = stepIndex === steps.length - 1;

  if (!activeStep) return null;

  const prevStep = () => setStepIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  const nextStep = () => setStepIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-canvas p-3.5 sm:p-4">
      {/* Cabeçalho compacto */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-primary">
          <Layers className="size-3.5" aria-hidden="true" />
          {clinicalCase.title}
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-navy shadow-sm">
          Etapa {stepIndex + 1} de {steps.length}
        </span>
      </div>

      {/* Seletor numérico 01–05 otimizado para toque no mobile */}
      <div
        className="mt-3 grid grid-cols-5 gap-1.5"
        role="tablist"
        aria-label="Etapas do caso clínico de Biomimética"
      >
        {steps.map((step, idx) => {
          const isCurrent = idx === stepIndex;
          return (
            <button
              key={step.imageSrc}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setStepIndex(idx)}
              className={`rounded-xl px-2 py-2 text-center text-xs font-extrabold transition active:scale-[0.97] ${
                isCurrent
                  ? "bg-primary text-white shadow-sm"
                  : "border border-line bg-white text-navy hover:border-primary/50 hover:text-primary"
              }`}
            >
              <span className="block">{String(idx + 1).padStart(2, "0")}</span>
              <span
                className={`mt-0.5 hidden truncate text-[10px] font-semibold sm:block ${
                  isCurrent ? "text-sky-100" : "text-muted"
                }`}
              >
                {step.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Palco 4:3 + Descrição lado a lado no desktop, empilhado no mobile */}
      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-navy">
          {isVisible && (
            <Image
              key={activeStep.imageSrc}
              src={activeStep.imageSrc}
              alt={`${activeStep.title} — ${activeStep.description}`}
              fill
              unoptimized
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 420px"
            />
          )}

          {/* Setas esquerda / direita para navegação rápida */}
          <button
            type="button"
            onClick={prevStep}
            aria-label="Etapa anterior"
            className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-navy/75 text-white backdrop-blur transition hover:bg-navy active:scale-95"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextStep}
            aria-label="Próxima etapa"
            className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-navy/75 text-white backdrop-blur transition hover:bg-navy active:scale-95"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>

          <span className="absolute bottom-2 left-2 rounded-lg bg-navy/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
            {String(stepIndex + 1).padStart(2, "0")}. {activeStep.shortLabel}
          </span>
        </div>

        {/* Texto da etapa atual + ação de avanço */}
        <div className="flex flex-col justify-between gap-3 px-0.5">
          <div>
            <h4 className="text-sm font-extrabold text-navy sm:text-base">{activeStep.title}</h4>
            <p className="mt-1.5 text-sm leading-6 text-muted">{activeStep.description}</p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={nextStep}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-primary shadow-sm ring-1 ring-line transition hover:bg-ice hover:text-navy"
            >
              {isLast ? (
                <>
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Rever da etapa 01
                </>
              ) : (
                <>
                  Próxima etapa ({String(stepIndex + 2).padStart(2, "0")})
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <p className="mt-3 border-t border-line/80 pt-2.5 text-[11px] leading-4 text-muted">
        Registro clínico educativo. A indicação e o planejamento variam conforme a avaliação
        individual de cada paciente.
      </p>
    </div>
  );
}
