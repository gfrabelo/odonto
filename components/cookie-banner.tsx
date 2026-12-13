"use client";

import { Cookie, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const CONSENT_STORAGE_KEY = "drgilvan-lgpd-consent-v1";
const CONSENT_EVENT = "drgilvan-lgpd-consent-change";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getClientConsentSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return "essential";
  }
}

// Durante o SSR retornamos um valor preenchido para evitar flash/hydration mismatch
function getServerConsentSnapshot(): string | null {
  return "pending-hydration";
}

export function CookieBanner() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(
    subscribeToConsent,
    getClientConsentSnapshot,
    getServerConsentSnapshot,
  );

  // Não exibe se o visitante já respondeu ou se está lendo a própria Política de Privacidade
  if (consent !== null || pathname === "/politica-de-privacidade") {
    return null;
  }

  const handleConsent = (level: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, level);
    } catch {
      // Ignora erro caso armazenamento esteja bloqueado no navegador
    }
    window.dataLayer?.push({
      event: "lgpd_consent",
      consent_level: level,
    });
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <aside
      role="dialog"
      aria-label="Aviso de privacidade e cookies"
      className="fixed bottom-20 left-4 right-4 z-50 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[420px]"
    >
      <div className="rounded-[24px] border border-line bg-white/95 p-5 shadow-[0_20px_50px_-15px_rgba(12,41,69,0.28)] backdrop-blur-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-ice text-primary">
              <Cookie className="size-4" aria-hidden="true" />
            </span>
            <strong className="text-sm font-extrabold text-navy">
              Sua privacidade importa
            </strong>
          </div>
          <button
            type="button"
            onClick={() => handleConsent("essential")}
            aria-label="Fechar aviso de cookies"
            className="grid size-7 shrink-0 place-items-center rounded-full text-muted transition hover:bg-ice hover:text-navy"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2.5 text-xs leading-5 text-muted">
          Utilizamos cookies para melhorar sua experiência e mensurar acessos ao site, conforme a
          LGPD. Saiba mais em nossa{" "}
          <Link
            href="/politica-de-privacidade"
            className="font-bold text-primary underline underline-offset-2 hover:text-navy"
          >
            Política de Privacidade
          </Link>
          .
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleConsent("accepted")}
            className="flex-1 rounded-full bg-primary px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-navy"
          >
            Aceitar e continuar
          </button>
          <button
            type="button"
            onClick={() => handleConsent("essential")}
            className="rounded-full border border-line bg-canvas px-4 py-2.5 text-xs font-bold text-navy transition hover:border-primary hover:text-primary"
          >
            Apenas essenciais
          </button>
        </div>
      </div>
    </aside>
  );
}
