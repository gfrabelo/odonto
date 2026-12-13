import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { CookieBanner } from "@/components/cookie-banner";
import { gilvan } from "@/data/gilvan";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const gtmId = "GTM-P6TKFZQ4";
const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`;

const title = `${gilvan.title} | ${gilvan.name}`;
const description = `Dentista em Santos desde ${gilvan.practiceSince}. Especialista em ${gilvan.specialties.join(" e ")} (${gilvan.cro}), com atendimento no Boqueirão.`;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: siteUrl,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    locale: "pt_BR",
    type: "website",
    siteName: gilvan.name,
    url: "/",
    images: [
      {
        url: "/gilvan/dr-gilvan-social.jpg",
        width: 1200,
        height: 630,
        alt: gilvan.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/gilvan/dr-gilvan-social.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <script id="google-tag-manager" dangerouslySetInnerHTML={{ __html: gtmScript }} />
      </head>
      <body className={manrope.variable}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
          <style>{".reveal { opacity: 1; transform: none; }"}</style>
        </noscript>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
