"use client";

import type { Service } from "@/data/gilvan";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export function ServicesAccordion({
  services,
  whatsappUrl,
}: {
  services: Service[];
  whatsappUrl: string;
}) {
  const [active, setActive] = useState<string | null>(services[0]?.section ?? null);

  useEffect(() => {
    const openLinkedTreatment = () => {
      const section = window.location.hash.slice(1);
      if (services.some((service) => service.section === section)) {
        setActive(section);
      }
    };

    openLinkedTreatment();
    window.addEventListener("hashchange", openLinkedTreatment);
    return () => window.removeEventListener("hashchange", openLinkedTreatment);
  }, [services]);

  return (
    <div className="divide-y divide-line border-y border-line">
      {services.map((service, index) => {
        const isOpen = active === service.section;
        const panelId = `${service.section}-detalhes`;
        return (
          <article key={service.section} id={service.section}>
            <button
              type="button"
              onClick={() => setActive(isOpen ? null : service.section)}
              className="flex w-full items-center gap-3 rounded-lg py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-4 md:py-6"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span aria-hidden="true" className="w-6 shrink-0 text-xs font-bold tracking-[0.1em] text-primary sm:w-8">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-lg font-bold tracking-[-0.02em] text-navy md:text-xl">
                {service.name}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`size-5 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div id={panelId} inert={!isOpen} className={`accordion-grid ${isOpen ? "is-open" : ""}`}>
              <div className="overflow-hidden">
                <div className="mb-5 rounded-2xl border border-line bg-white px-4 py-4 sm:ml-12 sm:px-5">
                  <p className="max-w-[64ch] leading-7 text-muted">{service.description}</p>
                  <a
                    href={whatsappUrl}
                    data-secao={service.section}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center gap-2 rounded text-sm font-extrabold text-primary hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Tirar dúvidas pelo WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
