import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ochrana osobných údajov - GDPR",
  description: "Informácie o spracúvaní a ochrane osobných údajov v advokátskej kancelárii ECKER-KÁN & PARTNERS v súlade s GDPR.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/gdpr",
  },
  openGraph: {
    title: "GDPR | ECKER-KÁN & PARTNERS",
    description:
      "Informácie o spracúvaní a ochrane osobných údajov podľa GDPR v ECKER-KÁN & PARTNERS.",
    url: "https://www.ecker-kan.sk/gdpr",
    images: ["/logo.svg"],
  },
};

export default function GDPRPage() {
  return (
    <main className="bg-white">
      <section className="py-24">
        <div className="container max-w-4xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Domov",
                    item: "https://www.ecker-kan.sk/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "GDPR",
                    item: "https://www.ecker-kan.sk/gdpr",
                  },
                ],
              }),
            }}
          />
          <h1 className="text-4xl font-semibold text-brand">
            Informácie týkajúce sa spracúvania a ochrany osobných údajov
          </h1>
          <p className="mt-2 text-sm text-black">(informačná povinnosť na zverejnenie na webovom sídle)</p>

          <div className="mt-8 space-y-8 text-base leading-relaxed text-black">
            <p>
              Ochrana osobných údajov našich klientov a iných fyzických osôb je pre nás dôležitá. Osobné údaje spracúvame v súlade s nariadením Európskeho parlamentu a rady (EÚ) č. 2016/679 o ochrane fyzických osôb pri spracúvaní osobných údajov a o voľnom pohybe takýchto údajov (ďalej len "GDPR"), zákonom č. 18/2018 Z. z. o ochrane osobných údajov a o zmene a doplnení niektorých zákonov (ďalej len "zákon o ochrane osobných údajov") a ostatnými všeobecne záväznými právnymi predpismi, najmä so zákonom č. 586/2003 Z. z. o advokácii v platnom znení. Dodržiavame aj Kódex správania Slovenskej advokátskej komory, s ktorým je možné sa oboznámiť na stránke komory.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-brand">Identifikačné a kontaktné údaje advokátskej kancelárie</h2>
              <div className="mt-4 space-y-1">
                <p><strong>Prevádzkovateľ:</strong> Advokátska kancelária ECKER - KÁN & PARTNERS, s.r.o.</p>
                <p>Zelená 2, 811 01 Bratislava - mestská časť Staré Mesto</p>
                <p><strong>IČO:</strong> 35 886 625</p>
                <p><strong>DIČ:</strong> 2021844418</p>
                <p><strong>IČ DPH:</strong> SK2021844418</p>
                <p><strong>Email:</strong> v.kan@ecker-kan.sk</p>
                <p><strong>Tel. č.:</strong> +421 2 5020 2911</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand">Pojmy týkajúce sa ochrany osobných údajov</h2>
              <div className="mt-4 space-y-3">
                <p><strong>Osobné údaje</strong> – akékoľvek údaje týkajúce sa identifikovanej alebo identifikovateľnej fyzickej osoby.</p>
                <p><strong>Dotknutá osoba</strong> – každá fyzická osoba, o ktorej sa spracúvajú osobné údaje.</p>
                <p><strong>Prevádzkovateľ</strong> – subjekt, ktorý určuje účel a prostriedky spracúvania osobných údajov.</p>
                <p><strong>Sprostredkovateľ</strong> – subjekt spracúvajúci údaje v mene prevádzkovateľa.</p>
                <p><strong>Príjemca</strong> – subjekt, ktorému sa údaje poskytujú alebo sprístupňujú.</p>
                <p><strong>Účel spracúvania</strong> – vopred stanovený zámer spracúvania osobných údajov.</p>
                <p><strong>Spracúvanie osobných údajov</strong> – akákoľvek operácia alebo súbor operácií s osobnými údajmi (zbieranie, usporiadanie, uchovávanie, výmaz atď.).</p>
                <p><strong>Súhlas</strong> – slobodne daný, konkrétny, informovaný a jednoznačný prejav vôle dotknutej osoby.</p>
                <p><strong>Oprávnený záujem</strong> – záujem prevádzkovateľa, ktorý prevažuje nad záujmami alebo právami a slobodami dotknutej osoby.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand">Informácie k spracúvaniu osobných údajov</h2>
              <h3 className="mt-4 text-lg font-semibold text-brand">Účel spracúvania a právny základ spracúvania údajov</h3>
              <ul className="mt-3 list-inside list-disc space-y-2">
                <li>poskytovanie právnych služieb a výkon advokátskeho povolania,</li>
                <li>plnenie zákonných a zmluvných povinností,</li>
                <li>vedenie ekonomickej agendy a archivácia,</li>
                <li>vybavovanie žiadostí dotknutých osôb,</li>
                <li>vybavovanie pracovnoprávnych vzťahov.</li>
              </ul>
              <p className="mt-4">
                Osobné údaje nespracúvame na iné účely ako boli pôvodne získané, iba ak na základe osobitných predpisov alebo so súhlasom dotknutej osoby.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-brand">Získavanie osobných údajov</h3>
              <ul className="mt-3 list-inside list-disc space-y-2">
                <li>priamo od klientov (telefonicky, e-mailom, osobne),</li>
                <li>od orgánov verejnej moci alebo iných osôb (v zákonom určených prípadoch),</li>
                <li>od klientov o tretích osobách pri zastupovaní (súdy, správne orgány…).</li>
              </ul>
              <p className="mt-4">
                Neposkytnutie osobných údajov môže ovplyvniť schopnosť našej kancelárie efektívne vybaviť vašu žiadosť alebo poskytnúť právne služby.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-brand">Príjemcovia údajov a prenos do tretích krajín</h3>
              <p className="mt-3">Osobné údaje môžeme sprístupniť:</p>
              <ul className="mt-3 list-inside list-disc space-y-2">
                <li>povereným zamestnancom alebo spolupracujúcim advokátom,</li>
                <li>účtovným poradcom,</li>
                <li>Slovenskej advokátskej komore,</li>
                <li>poskytovateľom softvérového vybavenia alebo podpory.</li>
              </ul>
              <p className="mt-4">
                Cezhraničný prenos do tretích krajín ani sprístupňovanie medzinárodným organizáciám nevykonávame.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-brand">Automatizované individuálne rozhodovanie a profilovanie</h3>
              <p className="mt-3">
                Nevykonávame automatizované individuálne rozhodovanie ani profilovanie. Neposkytujeme ani služby informačnej spoločnosti podľa čl. 8 ods. 1 GDPR.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-brand">Súhlas so spracúvaním údajov a jeho odvolanie</h3>
              <p className="mt-3">
                V prípade, že na spracúvanie osobných údajov je potrebný súhlas, poskytnutie údajov a udelenie súhlasu je dobrovoľné. Súhlas možno kedykoľvek odvolať, pričom odvolanie nemá vplyv na zákonnosť predchádzajúceho spracúvania.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-brand">Doba uchovávania osobných údajov</h3>
              <p className="mt-3">
                Osobné údaje uchovávame po nevyhnutnú dobu stanovenú právnymi predpismi a pre plnenie archivačných povinností, podľa odporúčaných lehôt Slovenskej advokátskej komory (spravidla 10 rokov; archívne registratúry, klientsky spis podľa zákonných požiadaviek a skartovacích pravidiel s výnimkami stanovenými osobitne – napr. spisy s originálmi listín, spisy v prebiehajúcich konaniach atď.).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-brand">Ochrana práv dotknutých osôb</h3>
              <p className="mt-3">
                Dotknutá osoba môže žiadať potvrdenie o spracúvaní, prístup, opravu, výmaz, obmedzenie spracúvania, prenosnosť osobných údajov, namietať spracúvanie a namietať automatizované individuálne rozhodovanie.
              </p>
              <p className="mt-3">
                V prípadoch, keď by poskytnutie informácií ohrozilo mlčanlivosť advokáta alebo práva iných osôb, môžeme byť povinní niektoré informácie neposkytnúť.
              </p>
              <p className="mt-3">
                V prípade podozrenia z porušenia práv máte právo obrátiť sa na Úrad na ochranu osobných údajov SR alebo na Slovenskú advokátsku komoru.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand">Kontakt</h2>
              <div className="mt-4 space-y-1">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:v.kan@ecker-kan.sk" className="text-brand hover:underline">
                    v.kan@ecker-kan.sk
                  </a>
                </p>
                <p>
                  <strong>Telefón:</strong>{" "}
                  <a href="tel:+421250202911" className="text-brand hover:underline">
                    +421 2 5020 2911
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

