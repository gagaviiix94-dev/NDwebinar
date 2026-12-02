/* DEMO stanja forme za prijavu: samo za pregled dizajna i predaju programerima.
   Obrisati ovaj fajl i njegov <script> u index.html kada se forma poveže sa pravim sistemom za prijave.

   index.html?demo=uspeh     posle 1,2 s prikazuje poruku koju posetilac vidi kada sistem potvrdi prijavu
   index.html?demo=neuspeh   posle 1,2 s prikazuje poruku o neuspelom slanju; upisani podaci ostaju u formi

   U demo prikazu ništa se ne šalje i ništa se ne čuva: forma šalje na lažnu adresu koju ovaj fajl presreće.
   Bez ?demo stranica radi kao i inače: assets/system.js šalje formu na adresu iz data-endpoint,
   a dok ta adresa nije upisana, pregledač otvara mailto zamenu iz action atributa. */
const mode = new URLSearchParams(location.search).get('demo');

if (mode === 'uspeh' || mode === 'neuspeh') {
  const form = document.querySelector('#prijava form.form');
  if (form) {
    const DEMO_ENDPOINT = '/__demo-prijava';
    form.dataset.endpoint = DEMO_ENDPOINT;

    const note = document.createElement('p');
    note.className = 'form__demo';
    note.textContent = mode === 'uspeh'
      ? 'Demo prikaz: prijava se ne čuva i mejl se ne šalje. Posle slanja vidiš poruku za uspešnu prijavu.'
      : 'Demo prikaz: prijava se ne čuva i mejl se ne šalje. Posle slanja vidiš poruku za neuspelo slanje.';
    form.prepend(note);

    const realFetch = window.fetch.bind(window);
    window.fetch = (url, options) => {
      if (String(url) !== DEMO_ENDPOINT) return realFetch(url, options);
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (mode === 'uspeh') resolve(new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }));
          else reject(new TypeError('demo: veza nije uspela'));
        }, 1200);
      });
    };
  }
}
