import { ScrollAnimation } from "@/components/ScrollAnimation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Domov",
  description:
    "Advokátska kancelária ECKER-KÁN & PARTNERS. Už viac ako 25 rokov našim klientom ponúkame právne služby najvyššej kvality vo všetkých právnych oblastiach. Kancelárie v Bratislave - Staré Mesto.",
  keywords: [
    "advokátska kancelária",
    "advokát Bratislava",
    "právne služby",
    "súdne spory",
    "konkurzy a reštrukturalizácie",
    "vymáhanie pohľadávok",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ECKER-KÁN & PARTNERS | Advokátska kancelária Bratislava",
    description: "Tradícia, stabilita a skúsenosti od roku 1991.",
    images: ["/logo.svg"],
    url: "https://www.ecker-kan.sk/",
    type: "website",
  },
};

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 z-0 opacity-10">
          <div 
            className="h-full w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(/justice.webp)' }}
          />
        </div>
        <div className="container relative z-10 grid min-h-[calc(100svh-4rem)] items-center gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-brand sm:text-4xl md:text-5xl">
              Advokátska kancelária ECKER‑KÁN & PARTNERS
          </h1>
            <p className="text-lg text-black">
              Už viac ako 25 rokov našim klientom ponúkame právne služby najvyššej kvality vo všetkých právnych oblastiach.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition hover:opacity-95 md:px-6 md:text-base"
                style={{ backgroundColor: '#580c25', color: '#ffffff' }}
              >
                Kontaktujte nás
              </a>
              <a
                href="#o-nas"
                className="inline-flex items-center justify-center rounded-full border-2 border-black px-5 py-3 text-sm text-black transition hover:bg-secondary md:px-6 md:text-base"
              >
                Zistiť viac
              </a>
            </div>
          </div>
          <div className="rounded-2xl border-2 border-secondary p-6 md:p-8">
            <div className="grid grid-cols-1 gap-6 text-center md:grid-cols-3">
              <div>
                <div className="text-2xl font-semibold text-black md:text-3xl">25+</div>
                <div className="mt-1 text-sm font-medium text-black">Rokov skúseností</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-black md:text-3xl">#1</div>
                <div className="mt-1 text-sm font-medium text-black">Stabilita a dôvera</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-black md:text-3xl">Stovky</div>
                <div className="mt-1 text-sm font-medium text-black">Spokojných klientov</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="o-nas" className="border-t border-secondary bg-white py-24 min-h-[100svh]">
        <div className="container">
          <ScrollAnimation>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-brand">Naše piliere</h2>
            </div>
          </ScrollAnimation>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ScrollAnimation delay={100} className="lg:order-2">
              <div className="rounded-2xl border border-secondary p-6">
                <h3 className="text-lg font-semibold text-brand">Tradícia</h3>
              <p className="mt-3 text-base leading-relaxed text-black">
                Advokátsku kanceláriu ECKER‑KÁN & PARTNERS založil v roku 1991 JUDr. Vladimír Kán s partnermi z prostredia justície.
              </p>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={200} className="lg:order-1">
              <div className="rounded-2xl border border-secondary p-6">
                <h3 className="text-lg font-semibold text-brand">Stabilita</h3>
              <p className="mt-3 text-base leading-relaxed text-black">
                Od svojho založenia sa advokátska kancelária ECKER-KÁN & PARTNERS vyprofilovala na{" "}
                <a
                  href="https://spectator.sme.sk/business/c/which-are-the-largest-law-firms-in-slovakia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-brand/40 underline-offset-4 hover:opacity-80"
                  style={{ textDecoration: "underline" }}
                >
                  najväčšiu slovenskú advokátsku kanceláriu
                </a>
                .
              </p>
              <p className="mt-3 text-base leading-relaxed text-black">
                Advokátskej kancelárii ECKER-KÁN & PARTNERS prejavili počas jej dlhoročnej existencie dôveru stovky zahraničných a domácich klientov.
              </p>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={300} className="lg:order-3">
              <div className="rounded-2xl border border-secondary p-6">
                <h3 className="text-lg font-semibold text-brand">Skúsenosti</h3>
              <p className="mt-3 text-base leading-relaxed text-black">
                Zakladatelia advokátskej kancelárie ECKER-KÁN & PARTNERS dlhoročne pôsobili ako sudcovia všeobecných súdov a na Ministerstve spravodlivosti SR.
              </p>
              <p className="mt-3 text-base leading-relaxed text-black">
                Právnici advokátskej kancelárie ECKER-KÁN & PARTNERS nadobudli neopakovateľné skúsenosti pri riešení právnych prípadov patriacich k najvýznamnejším v histórii samostatnosti Slovenskej republiky.
              </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      <section id="sluzby" className="bg-white py-24 min-h-[100svh]">
        <div className="container">
          <ScrollAnimation>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-brand">Zameranie</h2>
              <p className="mt-3 text-black">
                Advokátska kancelária ECKER-KÁN & PARTNERS sa osobitne zameriava na:
              </p>
            </div>
          </ScrollAnimation>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-2xl border border-secondary bg-white p-6">
              <h3 className="text-lg font-semibold text-brand">Komplexné poradenstvo</h3>
              <p className="mt-2 text-sm text-black">
                Poskytovanie komplexného právneho poradenstva súvisiaceho s každodennou podnikateľskou alebo inou činnosťou klientov a zastupovanie pri vymáhaní pohľadávok.
              </p>
            </div>
            <div className="rounded-2xl border border-secondary bg-white p-6">
              <h3 className="text-lg font-semibold text-brand">Súdne spory</h3>
              <p className="mt-2 text-sm text-black">
                Zastupovanie klientov v zložitých a závažných súdnych sporoch.
              </p>
            </div>
            <div className="rounded-2xl border border-secondary bg-white p-6">
              <h3 className="text-lg font-semibold text-brand">Konkurzy a reštrukturalizácie</h3>
              <p className="mt-2 text-sm text-black">
                Konkurzy, reštrukturalizácie a krízové riadenie podnikov prostredníctvom sesterskej spoločnosti BANKRUPTCY & RECOVERY SERVICE.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="klienti" className="border-t border-secondary bg-white py-24 min-h-[100svh]">
        <div className="container">
          <ScrollAnimation>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-brand">Klienti</h2>
              <p className="mt-3 text-black">
                Medzi našich klientov patria najvýznamnejšie mená z rôznych oblastí trhu. Spomedzi stoviek klientov napríklad aj:
              </p>
            </div>
          </ScrollAnimation>
          <ul className="mt-10 grid grid-cols-2 gap-3 text-sm text-black sm:grid-cols-3 md:grid-cols-4">
            {[
              "BTS Airport Bratislava",
              "Cofely – GDF Suez",
              "ČSOB",
              "DPD",
              "Eximbanka SR",
              "Fond národného majetku",
              "IBM",
              "Legrand",
              "Mercedes-Benz Financial Services Slovakia",
              "Ministerstvo životného prostredia SR",
              "Nestle",
              "OMV",
              "PPF",
              "RTVS",
              "Sberbank",
              "Slovak Telekom",
              "Slovenská pošta",
              "Slovenská sporiteľňa",
              "Slovenská záručná a rozvojová banka",
              "Slovenský pozemkový fond",
              "SPP",
              "Tatra banka",
              "Transpetrol",
              "UniCredit",
            ].map((client) => (
              <li key={client} className="rounded-lg border border-secondary bg-white px-3 py-2 text-center">
                {client}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kontakt" className="bg-white py-24 min-h-[100svh]">
        <div className="container">
          <ScrollAnimation>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-brand">Kontakt</h2>
            </div>
          </ScrollAnimation>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-secondary bg-white p-6">
              <h3 className="text-lg font-semibold text-brand">Kancelária Bratislava – Staré Mesto</h3>
              <p className="mt-2 text-sm font-medium text-black">
                Nám. M. Benku 9/C1<br />
                811 07 Bratislava
              </p>
              <div className="mt-3 space-y-1 text-sm font-medium text-black">
                <a href="tel:+421250202911" className="text-black hover:opacity-80">Tel.: +421 2 5020 2911</a><br />
                <span className="text-black">Fax.: +421 2 5020 2914</span><br />
                <a href="mailto:v.kan@ecker-kan.sk" className="text-black hover:opacity-80">Email: v.kan@ecker-kan.sk</a>
              </div>
              <div className="mt-4">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d341.5521087234535!2d17.12267988927482!3d48.15322474411001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c89496bd9a2ad%3A0x4ef8f9b7dd71053c!2sEcker%20-%20K%C3%A1n%20%26%20Partners!5e0!3m2!1ssk!2ssk!4v1762641516503!5m2!1ssk!2ssk" 
                  className="h-56 w-full rounded-xl sm:h-72 md:h-80" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="rounded-2xl border-2 border-secondary bg-white p-6">
              <h3 className="text-lg font-semibold text-brand">Kancelária Bratislava – Historické centrum</h3>
              <p className="mt-2 text-sm font-medium text-black">
                Zelená 2<br />
                811 01 Bratislava
              </p>
              <div className="mt-3 space-y-1 text-sm font-medium text-black">
                <a href="tel:+421250202911" className="text-black hover:opacity-80">Tel.: +421 2 5020 2911</a><br />
                <span className="text-black">Fax.: +421 2 5020 2914</span><br />
                <a href="mailto:v.kan@ecker-kan.sk" className="text-black hover:opacity-80">Email: v.kan@ecker-kan.sk</a>
              </div>
              <div className="mt-4">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d166.39312219028878!2d17.107517296137!3d48.14321495648144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c8942d26f6ced%3A0xe62cb76414cc86e4!2sZelen%C3%A1%202%2C%20811%2001%20Bratislava!5e0!3m2!1ssk!2ssk!4v1762641608599!5m2!1ssk!2ssk" 
                  className="h-56 w-full rounded-xl sm:h-72 md:h-80" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <a
              href="tel:+421250202911"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition hover:opacity-95"
              style={{ backgroundColor: '#580c25', color: '#ffffff' }}
            >
              Zavolajte nám
            </a>
          </div>
        </div>
      </section>
      </main>
  );
}
