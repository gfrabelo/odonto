import { gilvan, gilvanAddress } from "@/data/gilvan";
import { getSaoPauloYear } from "@/lib/sao-paulo-year";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${gilvan.name}`,
  description: `Política de Privacidade e proteção de dados (LGPD) do consultório odontológico ${gilvan.name} (${gilvan.cro}) em ${gilvan.city}/${gilvan.state}.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacyPolicyPage() {
  const year = getSaoPauloYear();
  const whatsappUrl = createWhatsAppUrl(
    gilvan.whatsapp,
    "Olá! Tenho uma dúvida sobre a Política de Privacidade e meus dados pessoais.",
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Header simplificado mantendo identidade Lumina */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-xl">
        <div className="container-site flex h-[76px] items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${gilvan.name}, início`}>
            <span className="grid size-10 place-items-center rounded-full bg-primary text-white transition-transform group-hover:-rotate-6">
              <Sparkles className="size-4" strokeWidth={2} />
            </span>
            <span className="leading-none">
              <strong className="block text-[15px] font-extrabold tracking-[-0.03em] text-navy">
                {gilvan.name}
              </strong>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.19em] text-muted">
                {gilvan.cro} • {gilvan.city}
              </span>
            </span>
          </Link>

          <Link href="/" className="button-secondary bg-white text-xs sm:text-sm">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar ao site
          </Link>
        </div>
      </header>

      <main className="py-14 md:py-20">
        <div className="container-site max-w-[860px]">
          <div className="rounded-[32px] border border-line bg-white p-6 shadow-soft sm:p-10 md:p-12">
            <p className="eyebrow">Transparência & LGPD</p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-navy sm:text-4xl">
              Política de Privacidade
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              Última atualização: Dezembro de {year} • Em conformidade com a Lei Geral de Proteção
              de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
            </p>

            <div className="mt-8 space-y-8 border-t border-line pt-8 text-sm leading-7 text-ink/90 sm:text-[15px]">
              <section>
                <h2 className="text-lg font-extrabold text-navy">1. Identificação do Controlador</h2>
                <p className="mt-2 text-muted">
                  Este site é mantido pelo consultório odontológico de{" "}
                  <strong className="text-navy">{gilvan.name}</strong> ({gilvan.cro}), localizado na{" "}
                  {gilvanAddress}. Prezamos pelo sigilo profissional odontológico e pela proteção
                  dos dados pessoais de todos os visitantes e pacientes.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-extrabold text-navy">2. Quais dados coletamos</h2>
                <p className="mt-2 text-muted">
                  Nosso site tem caráter informativo e não realiza cadastros ocultos nem exige envio
                  de dados sensíveis por formulários online. Os dados podem ser tratados em duas
                  situações:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                  <li>
                    <strong className="text-navy">Contato voluntário:</strong> quando você opta por
                    iniciar uma conversa via WhatsApp ({gilvan.whatsappDisplay}) ou ligação
                    telefônica, compartilhando espontaneamente seu nome, telefone e informações para
                    agendamento de avaliação.
                  </li>
                  <li>
                    <strong className="text-navy">Dados técnicos de navegação e cookies:</strong>{" "}
                    informações anônimas ou pseudonimizadas sobre acesso às páginas, cliques em
                    botões de contato, tipo de dispositivo e origem da visita, utilizadas para medir
                    o desempenho do site e de campanhas de divulgação.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-extrabold text-navy">3. Finalidade do uso dos dados</h2>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-muted">
                  <li>Responder solicitações de contato e realizar o agendamento de consultas;</li>
                  <li>
                    Compreender quais conteúdos e tratamentos são mais relevantes para os pacientes;
                  </li>
                  <li>
                    Mensurar a efetividade de anúncios e melhorar a estabilidade e velocidade do
                    site;
                  </li>
                  <li>Cumprir obrigações legais, regulatórias e éticas da área odontológica.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-extrabold text-navy">
                  4. Cookies e serviços de terceiros
                </h2>
                <p className="mt-2 text-muted">
                  Utilizamos cookies essenciais (como o registro da sua preferência no aviso de
                  privacidade) e ferramentas de mensuração e mapa fornecidas por terceiros:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                  <li>
                    <strong className="text-navy">Google Tag Manager / Google Ads / Analytics:</strong>{" "}
                    para contagem estatística de visitas e cliques em canais de agendamento.
                  </li>
                  <li>
                    <strong className="text-navy">Google Maps:</strong> incorporado na seção de
                    localização para facilitar a visualização do endereço e rotas até o consultório.
                  </li>
                  <li>
                    <strong className="text-navy">WhatsApp e Instagram:</strong> ao clicar nesses
                    links, você será direcionado às plataformas da Meta, sujeitas às respectivas
                    políticas de privacidade.
                  </li>
                </ul>
                <p className="mt-3 text-muted">
                  Você pode gerenciar ou desativar cookies a qualquer momento nas configurações do
                  seu navegador ou escolhendo &ldquo;Apenas essenciais&rdquo; no aviso exibido ao
                  acessar o site.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-extrabold text-navy">
                  5. Compartilhamento e segurança das informações
                </h2>
                <p className="mt-2 text-muted">
                  Não vendemos, alugamos nem comercializamos dados pessoais. Todo o tráfego deste
                  site ocorre sob conexão criptografada (HTTPS) e eventuais dados informados no
                  atendimento são tratados exclusivamente pela equipe do consultório, em estrita
                  observância ao sigilo profissional.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-extrabold text-navy">
                  6. Seus direitos como titular (Art. 18 da LGPD)
                </h2>
                <p className="mt-2 text-muted">
                  A qualquer momento, você pode solicitar confirmação da existência de tratamento,
                  acesso, correção de dados incompletos ou desatualizados, eliminação de dados
                  tratados com base no consentimento ou revogação do consentimento fornecido.
                </p>
              </section>

              <section className="rounded-2xl border border-line bg-ice/60 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-white">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-extrabold text-navy">
                      Canal de contato sobre privacidade
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Para exercer seus direitos previstos na LGPD ou esclarecer qualquer dúvida
                      sobre esta Política de Privacidade, fale com nossa equipe:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-primary">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-2 hover:text-navy"
                      >
                        WhatsApp: {gilvan.whatsappDisplay}
                      </a>
                      {gilvan.phones.map((landline) => (
                        <a
                          key={landline.href}
                          href={`tel:${landline.href}`}
                          className="underline underline-offset-2 hover:text-navy"
                        >
                          Tel: {landline.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-navy py-8 text-white">
        <div className="container-site flex flex-col gap-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {gilvan.name} • {gilvan.cro}
          </p>
          <Link href="/" className="font-bold text-white/85 underline underline-offset-2 hover:text-white">
            Voltar para a página inicial
          </Link>
        </div>
      </footer>
    </div>
  );
}
