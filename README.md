# AI radi – ti zarađuješ: landing stranica za prijavu na webinar

Statična stranica za prijavu na besplatan webinar Nauči Dizajn „AI radi – ti zarađuješ“
(subota, 12. 12. 2026. u 19 h, 45 minuta, uživo na Zoom-u). Predaje se programerima kao
dizajn i polazni kod. Specifikacija (koncept, sekcije, vizuelni sistem, copy, slike, tok
prijave, izveštaj) je u posebnom dokumentu koji deli Dragana.

## Pokretanje

Stranica koristi JavaScript module, pa se otvara preko lokalnog servera, ne direktno kao fajl:

    npx serve .
    # ili
    python3 -m http.server 8000

Zatim u pregledaču: http://localhost:8000 (ili adresa koju server ispiše).

Demo stanja forme, bez slanja i bez čuvanja podataka:

- `index.html?demo=uspeh`: slanje, pa poruka o uspešnoj prijavi
- `index.html?demo=neuspeh`: slanje, pa poruka o neuspehu; podaci ostaju u formi

## Fajlovi

    index.html               stranica
    privatnost.html          mesto za politiku privatnosti (nacrt, noindex)
    favicon.svg, share.jpg   ikonica i slika za deljenje (snimak prvog ekrana, 1440 x 900)
    assets/system.css        osnovni stil, mreža, tipografija, forma
    assets/system.js         navigacija, meni na telefonu, provera i slanje forme
    assets/layout/           raspored sekcija i hero
    assets/motion/           stanja dugmadi i linkova, ulazak heroja
    assets/moments/          fotografija koja se razvija u sekciji Polaznici (picture-develops)
    assets/ui/               kartice i pomoćne komponente
    assets/client/           logo, fotografije i objave polaznika (WebP), font Onest sa licencom
    assets/demo-forma.js     SAMO ZA DEMO, briše se pre objave

Stil specifičan za ovu stranicu je u dva `<style>` bloka u `<head>` stranice index.html:
prvi drži boje, font i mere brenda, drugi raspored pojedinih sekcija.

## Pre objave

1. Forma: u `index.html` upisati adresu serverske funkcije u `data-endpoint` na `<form>`.
   Funkcija prima POST sa poljima `ime` i `email` (FormData), upisuje prijavu (Zoom
   registracija ili lista u platformi za mejlove) i vraća 2xx tek kada je prijava sačuvana.
   Ključevi za Zoom i email platformu stoje samo na serveru.
2. Obrisati `assets/demo-forma.js`, njegov `<script>` red na dnu `index.html` i stil `.form__demo`.
3. `action="mailto:prijave@naucidizajn.example"` na formi je zamena dok ne postoji
   `data-endpoint`; posle povezivanja ga zameniti adresom funkcije ili ukloniti.
4. Nacrti: šest mesta označenih klasom `draft` (crvena isprekidana linija) čeka sadržaj:
   demo sajta, dva odgovora u FAQ, tekst o privatnosti uz formu, kontakt email u podnožju
   i tekst u `privatnost.html`. Kada su popunjeni, ukloniti klasu `draft`.
5. Upisati konačnu adresu stranice u `<link rel="canonical">` (sada pod komentarom) i
   apsolutne adrese za `og:image` (i dodati `og:url`).
6. Font Raptor Text se sada učitava sa Webflow CDN-a sajta naucidizajn.com (adrese u
   `@font-face` na vrhu `index.html`). Preporuka: hostovati ga uz stranicu, uz proveru
   licence. Ako se ne učita, stranica koristi Onest (u paketu, OFL).
7. Demo video, kada stigne: `assets/client/demo.mp4` (16:9, H.264, bez automatskog zvuka,
   sa kontrolama), `assets/client/demo.vtt` (titlovi) i `assets/client/demo-poster.webp`
   (1920 x 1080); mesto je obeleženo komentarom `CLIENT FILE` u sekciji `#primer`.
8. `privatnost.html`: odobren tekst, pa ukloniti `noindex`.

## Licence

- Osnovni CSS i JavaScript u `assets/` (osim `assets/client/`) potiču iz Taste Skill
  kompleta (MIT, Leonxlnx): `LICENSE-taste-skill.txt`.
- Font Onest: SIL Open Font License, `assets/client/fonts/OFL-onest.txt`.
- Logo, fotografije i objave polaznika su materijali Nauči Dizajn.
