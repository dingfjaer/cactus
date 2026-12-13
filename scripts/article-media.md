# Bilder og video i Fjærdinghage

Vanlige Markdown-innlegg kan fortsatt skrives som .md med `![alternativ tekst](bilde.webp)`.
For et fotoessay kopierer du [medietesten](../src/content/post/going-home-medietest.mdx)
til en ny .mdx-fil i src/content/post/. Gi den et eget filnavn, tittel, beskrivelse,
dato og relevante emneknagger. Behold draft: true mens du skriver.

Kjør `pnpm dev` og åpne /posts/going-home-medietest/ på adressen terminalen viser.
Legg importene rett etter frontmatter og behold en tom linje rundt hver komponent.

```mdx
import ArticleImage from "@/components/blog/ArticleImage.astro";
import ArticleGallery from "@/components/blog/ArticleGallery.astro";
import ArticleVideo from "@/components/blog/ArticleVideo.astro";
import stasjon from "./images/stasjon.webp";
import vindu from "./images/vindu.webp";

Toget sto fortsatt på perrongen.

<ArticleImage src={stasjon} alt="Et tomt tog ved spor tre i skumringen" caption="Oslo S, desember." />

Jeg fant en plass ved vinduet.

<ArticleGallery wide columns={2} label="Avreise" images={[
  { src: stasjon, alt: "Lyset fra toget faller på perrongen" },
  { src: vindu, alt: "Bylys speiles i togvinduet", caption: "På vei hjem." }
]} />

<ArticleVideo src="/video/tog.mp4" poster={vindu} label="Toget kjører ut fra Oslo S" subtitles="/video/tog.vtt" />
```

Bytt ut eksempelfilene med dine egne. Bruk `caption` for valgfri bildetekst eller videotekst.
I gallerier angis bildeteksten per bilde. Alle tre komponentene støtter `wide`.
Med wide kan mediet bli opptil 1080 px bredt med innholdsfortegnelsen til høyre.
Under 1200 px finner du da snarveiene under «Innhold» etter tittelen. Gallerier har to kolonner som standard, tre med `columns={3}`
og én under 640 px.

- **Bilder** krever beskrivende alt-tekst. Importer fra src/content/post/images/
  for å få responsive varianter fra Astro. En streng som "/bilder/tog.webp"
  peker på public/bilder/tog.webp og brukes direkte. Bildene lastes ved behov.
  Bruk `eager` kun for et enkeltbilde som er synlig ved første visning.
  Klikk eller Enter åpner full størrelse. Bruk Tilbake for å fortsette lesingen.
- **Video** krever src og en kort label. Bruk en komprimert fil under public/video/
  eller en direkte HTTPS-lenke til videofilen. Se den eksterne MP4-en i medietesten.
  Velg gjerne et posterbilde med samme proporsjoner som filmen. Spilleren har
  nettleserens kontroller, ingen autostart og preload="none". Uten poster kan
  høyden endres ved avspilling. For tale og viktige lyder legger du ved WebVTT
  med subtitles. Norsk er standard. For engelsk bruker du lang="en" og
  trackLabel="English". Beskriv viktig visuell informasjon i teksten.
- **Før publisering** komprimer bildene og fjern GPS-data før import. Lenken
  åpner selve kildefilen. Hold store originaler utenfor Git og bruk ekstern
  hosting for lange videoer. En kladd skjuler artikkelsiden i produksjon,
  men beskytter ikke filer i public eller et offentlig Git-repo.
  Sjekk mobil, tastatur, teksting og begge temaer. Fjern draft-taggen,
  sett draft: false og kjør `pnpm build` når artikkelen er klar.

## Private utkast med egne medier

Legg index.mdx og en media-mappe sammen i `src/content/post/local-drafts/<slug>/`.
Bruk `slug: mitt-essay` og `draft: true` i frontmatter. Importer lokale filer
relativt, for eksempel `import film from "./media/film.mp4?url";` og bruk
`<ArticleVideo src={film} label="Toget kjører ut fra Oslo S" />`.
Kjør utviklingsserveren på 127.0.0.1 og åpne /posts/mitt-essay/.
Astro deler innholdsindeks mellom utvikling og bygging. Hvis en lokal kladd
gir feil etter en produksjonsbygging, kjør `pnpm exec astro dev stop` og start
utviklingsserveren på nytt med `pnpm exec astro dev --host 127.0.0.1 --port 4387`.
Mappen har ingen sikkerhetskopi i Git. Ta egen kopi av tekst og medier.

Når publisering er avklart, flytt hele essaymappen fra local-drafts til
src/content/post/ og behold slug. Sjekk samtykke, rettigheter, teksting og
skjulte kommentarer før du setter publiseringsdato og endrer draft til false.
Selv kommentarer i kilden er lesbare i et offentlig repo.
