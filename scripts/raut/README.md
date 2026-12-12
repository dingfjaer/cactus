# Raut-innlegg til Fjærdinghage

43 selvstendige notater på norsk. De første 28 ble kontrollert 23. september 2026; seks fra Raut #197 ble lagt til og kildekontrollert 2. oktober 2026. Utvalget vektlegger UX, universell utforming, innholdsdesign, frontend, samarbeid og produktutvikling.

## Publisering

Alle innlegg ligger direkte i `src/content/post/` med prefikset `raut-`, og alle har `draft: false`. De bruker hagens eksisterende felter: `title`, `description`, `publishDate`, `tags` og `draft`. Titlene er under 61 tegn og beskrivelsene under 161 tegn.

Hvert innlegg har `Rauting` og to emnetagger. Universell utforming er tagget `uu`. Den eksisterende Astro-konfigurasjonen normaliserer alle tagger til små bokstaver, så samlesiden blir `/tags/rauting/`.

Datoene er hentet fra den enkelte raden i [Raut-arkivet](https://raut.no/utgaver), ikke fra originalartiklenes publiseringsdatoer. Ingen `updatedDate` er satt, slik at opprinnelig sortering beholdes.

Kortene er vanlig HTML i Markdown og bruker `.raut-source-card`-stilene som er lagt til i `src/styles/global.css`. Ta med disse stilene dersom innleggene flyttes til en annen kopi av nettstedet. Kortene støtter lyst og mørkt tema, tydelig tastaturfokus og varsling om at kilden åpnes i ny fane. Det brukes ingen eksterne bilder eller nye avhengigheter.

## Redaksjonelt

Hovedpoengene er selvstendige, korte parafraser av de lenkede originalartiklene. «Ding! 💡» er KI-formulerte refleksjoner på oppdrag fra Ding, skrevet i jeg-form med utgangspunkt i hagens eksisterende interesser. De inneholder ikke påstander om oppdiktede prosjekter, tester eller arbeidserfaringer. Refleksjonene er skilt fra kildesammendraget.

Artikkelkortet lenker til kilden, mens fotnoten peker til Raut-utgaven som tipset om den. Sporingsparametere er fjernet fra artikkelkortene. `manifest.json` inneholder opprinnelig Raut-lenke, verifisert måladresse, utgave, dato, fil og kontrollgrunnlag.

Designsystemets V1-artikkel har flyttet fra `/bloggen/2025/V1` til `/no/blog/V1`; kortet bruker den fungerende adressen. Cloud Four og PACT-artikkelen ble lest via nettsøk fordi direkte henting ble blokkert. Artiklene om NRKs overganger og indeksen for digital inkludering ble utelatt fordi originalinnholdet ikke kunne kontrolleres tilstrekkelig.

## Innlegg

| Dato fra Raut | Innlegg | Utgave |
| --- | --- | --- |
| 2025-01-13 | [Tilgjengelighet er en praksis, ikke en sluttkontroll](../../src/content/post/raut-tilgjengelighet-er-en-praksis.md) | [Raut #128](https://raut.no/128) |
| 2025-02-03 | [Tilgjengelig frontend starter med riktige byggesteiner](../../src/content/post/raut-tilgjengelig-frontend.md) | [Raut #131](https://raut.no/131) |
| 2025-02-17 | [Når KI tar feil, har grensesnittet også et ansvar](../../src/content/post/raut-design-for-usikre-ki-svar.md) | [Raut #133](https://raut.no/133) |
| 2025-02-17 | [Flytende typografi på brukerens premisser](../../src/content/post/raut-typografi-paa-brukerens-premisser.md) | [Raut #133](https://raut.no/133) |
| 2025-03-10 | [Designsystemet som felles grunn å bygge på](../../src/content/post/raut-designsystemet-som-fellesgrunn.md) | [Raut #136](https://raut.no/136) |
| 2025-03-10 | [Nettleseren som designverktøy](../../src/content/post/raut-design-i-nettleseren.md) | [Raut #136](https://raut.no/136) |
| 2025-03-31 | [PACT: fire spørsmål før du begynner å tegne](../../src/content/post/raut-pact-foer-du-tegner.md) | [Raut #139](https://raut.no/139) |
| 2025-03-31 | [Ikke mist brukeren når skjemaet sendes inn](../../src/content/post/raut-ikke-mist-fokus-ved-innsending.md) | [Raut #139](https://raut.no/139) |
| 2025-04-07 | [Når chat gjør en enkel handling mer tungvint](../../src/content/post/raut-chat-er-ikke-alltid-riktig.md) | [Raut #140](https://raut.no/140) |
| 2025-04-07 | [Navigasjon som fungerer med tastatur](../../src/content/post/raut-navigasjon-med-tastatur.md) | [Raut #140](https://raut.no/140) |
| 2025-05-05 | [Begrensninger som setter kreativiteten i gang](../../src/content/post/raut-kreative-begrensninger.md) | [Raut #143](https://raut.no/143) |
| 2025-05-05 | [Et eget sted på nettet er verdt å ta vare på](../../src/content/post/raut-et-eget-sted-paa-nettet.md) | [Raut #143](https://raut.no/143) |
| 2025-05-26 | [Lyd er også interaksjonsdesign](../../src/content/post/raut-lyd-som-interaksjonsdesign.md) | [Raut #146](https://raut.no/146) |
| 2025-08-25 | [Fra prosjekt til produkt krever en annen styring](../../src/content/post/raut-fra-prosjekt-til-produkt.md) | [Raut #154](https://raut.no/154) |
| 2025-09-01 | [Er vi enige, eller har vi bare sluttet å spørre?](../../src/content/post/raut-enighet-eller-stillhet.md) | [Raut #155](https://raut.no/155) |
| 2025-09-22 | [Din konto, min konto – eller bare konto?](../../src/content/post/raut-din-eller-min-konto.md) | [Raut #158](https://raut.no/158) |
| 2025-09-22 | [Hva ligger bak motstanden mot brukerinnsikt?](../../src/content/post/raut-hvorfor-dropper-vi-brukerinnsikt.md) | [Raut #158](https://raut.no/158) |
| 2025-10-06 | [Brukerens innsats er en kostnad](../../src/content/post/raut-brukerens-innsats-er-en-kostnad.md) | [Raut #160](https://raut.no/160) |
| 2025-10-13 | [Lettere nettsider begynner med brukerreisen](../../src/content/post/raut-lettere-nettsider.md) | [Raut #161](https://raut.no/161) |
| 2025-10-13 | [Tilgjengelige farger trenger ikke være kjedelige](../../src/content/post/raut-farger-og-tilgjengelighet.md) | [Raut #161](https://raut.no/161) |
| 2026-01-12 | [Når tilgjengelighet gjør hverdagen bedre for flere](../../src/content/post/raut-naar-tilgjengelighet-hjelper-flere.md) | [Raut #172](https://raut.no/172) |
| 2026-01-19 | [Klikkbare kort uten knapper inni lenker](../../src/content/post/raut-kort-uten-nestede-klikk.md) | [Raut #173](https://raut.no/173) |
| 2026-03-24 | [Designprosessen kan bli kortere uten å forsvinne](../../src/content/post/raut-designprosessen-kan-komprimeres.md) | [Raut #182](https://raut.no/182) |
| 2026-04-28 | [Et ferdig grensesnitt er ikke et ferdig løst problem](../../src/content/post/raut-mer-enn-produksjon.md) | [Raut #187](https://raut.no/187) |
| 2026-08-18 | [Gjør arbeidet bak skjermbildene synlig](../../src/content/post/raut-synliggjoer-designarbeidet.md) | [Raut #193](https://raut.no/193) |
| 2026-08-25 | [HTML kan mer enn vi ofte gir det ansvar for](../../src/content/post/raut-html-kan-mer.md) | [Raut #194](https://raut.no/194) |
| 2026-09-08 | [Trenger alle nettsider en synlig temabryter?](../../src/content/post/raut-trenger-vi-temabryteren.md) | [Raut #195](https://raut.no/195) |
| 2026-09-22 | [Færre detaljer gir mer rom for omtanke](../../src/content/post/raut-faerre-detaljer-mer-omtanke.md) | [Raut #196](https://raut.no/196) |
| 2026-09-29 | [Når koden blir billigere, blir problemforståelsen viktigere](../../src/content/post/raut-naar-koden-blir-billigere.md) | [Raut #197](https://raut.no/197) |
| 2026-09-29 | [Et mer polert uttrykk er ikke alltid bedre design](../../src/content/post/raut-polert-er-ikke-alltid-bedre.md) | [Raut #197](https://raut.no/197) |
| 2026-09-29 | [KI-debatten trenger mer tillit mellom dem som lager ting](../../src/content/post/raut-ki-debatten-og-tilliten.md) | [Raut #197](https://raut.no/197) |
| 2026-09-29 | [Tilgjengelighet avgjør om hele tjenesten virker](../../src/content/post/raut-uu-i-digitale-helsetjenester.md) | [Raut #197](https://raut.no/197) |
| 2026-09-29 | [Kontroll over KI krever mer enn en godkjenningsknapp](../../src/content/post/raut-ki-kontroll-mer-enn-godkjenning.md) | [Raut #197](https://raut.no/197) |
| 2026-09-29 | [Verdiene våre vises i valgene vi belønner](../../src/content/post/raut-verdier-vises-i-valgene.md) | [Raut #197](https://raut.no/197) |
| 2026-10-06 | [Hva om leselista aldri skal bli tom?](../../src/content/post/raut-leselista-kan-renne-forbi.md) | [Raut #198](https://raut.no/198) |
| 2026-10-13 | [Hvordan vet en kodeagent hvilken blåfarge den skal velge?](../../src/content/post/raut-designsystem-for-kodeagenter.md) | [Raut #199](https://raut.no/199) |
| 2026-10-20 | [Hvor skal neste generasjon lære god smak?](../../src/content/post/raut-smak-krever-oevelse.md) | [Raut #200](https://raut.no/200) |
| 2026-10-27 | [Hva skjer med appen når skjermen brettes ut?](../../src/content/post/raut-naar-skjermen-brettes.md) | [Raut #201](https://raut.no/201) |
| 2026-11-03 | [Trenger ideen mer arbeid eller bare mer tid?](../../src/content/post/raut-design-som-hage.md) | [Raut #202](https://raut.no/202) |
| 2026-11-10 | [Hva gjør en liten y til en NRK-bokstav?](../../src/content/post/raut-nrk-sans.md) | [Raut #203](https://raut.no/203) |
| 2026-11-17 | [Vet kodeagenten hva nettleseren allerede kan?](../../src/content/post/raut-nettleseren-kan-allerede.md) | [Raut #204](https://raut.no/204) |
| 2026-11-24 | [Hva skjer når jeg trykker på overskriften?](../../src/content/post/raut-treffflate-for-utvidelse.md) | [Raut #205](https://raut.no/205) |
| 2026-12-08 | [Hvor slutter skalering og hvor begynner rotasjon?](../../src/content/post/raut-usynlige-hjoerner.md) | [Raut #206](https://raut.no/206) |

## Flytting og justeringer

Innleggene er flyttet fra den lokale prosjektkopien til `/Users/ding/Github/cactus/src/content/post/`. Kortstilene er lagt til i dette prosjektets `src/styles/global.css`.

Alle innlegg bruker overskriftene «Key takeaways» og «Ding! 💡». Kildelinjen har formatet `[Raut#182](https://raut.no/182), 24. mars 2026`.


## Videre bruk

Den personlige Codex-skillen `hage-lesetips` i `~/.codex/skills/hage-lesetips/`
bruker denne dokumentasjonen og faktiske innlegg som mal. Den tar imot Raut-utgaver,
Medium-lenker og leselister, velger relevante kilder, leser originalinnhold og lager
publiseringsklare Markdown-filer uten bilder. Den gjør ingen automatisk commit,
push eller deploy. Skillen er lokal for denne Mac-en og følger ikke repoet i Git.

Før nye innlegg: sammenlign kildelenker med manifestene og Markdown-filene for å
unngå dubletter. Bevar originale kontrolldatoer i manifestet; nye rader får egen
`checkedOn`, og `lastBatchCheckedOn` viser siste tillegg.

For #197 er datoen kontrollert både på utgaven og i arkivet. «For the Designless»
lenker til forfatterens åpne parallellpublisering på LinkedIn. Helseinnlegget bruker
Uu-tilsynets direkte lenkede oppsummering, ikke en oppsummering av en ulest rapport.
KI-prognoser og debattinnlegg er tydelig omtalt som forfatterperspektiver. Videoer,
produktnyheter og øvrige inspirasjonslenker ble ikke valgt til denne faglige runden.

## Raut #198–206 · 12. desember 2026

Ni nye notater, ett fra hver utgave. #198 hadde tittelen som adresse for Hardik Pandyas tekst. Den fungerende lenken i #199 brukes én gang. For «The taste paradox» ga Medium 403. Forfatterens åpne Substack-utgave er brukt. Duo Gallery er en visuell referanse. Øvrige lenker ble valgt bort redaksjonelt, inkludert videoer uten undersøkt innhold.
