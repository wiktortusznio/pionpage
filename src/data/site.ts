// ============================================================
//  PION Budownictwo i Remonty – WSZYSTKIE dane strony w jednym miejscu.
//  UWAGA: to marka fikcyjna (projekt koncepcyjny / DEMO).
//  Dane kontaktowe, liczby, ceny i miejscowości są PRZYKŁADOWE.
// ============================================================

export const site = {
  demo: true, // true = <meta name="robots" content="noindex"> + oznaczenia demo
  name: 'PION Budownictwo i Remonty',
  shortName: 'PION',
  tagline: 'Wszystko w pionie.',
  city: 'Miasto',
  radiusKm: 50,

  // --- Kontakt (PRZYKŁADOWY) ---
  phone: '000 000 000',
  phoneHref: '+48000000000',
  email: 'biuro@przyklad.pl',
  address: {
    street: 'ul. Przykładowa 7',
    postalCode: '00-000',
    city: 'Miasto',
    country: 'PL',
  },
  nip: '000-000-00-00', // przykładowy NIP
  regon: '000000000', // przykładowy REGON

  // Godziny pracy biura (do strony i do danych strukturalnych schema.org)
  hours: [
    { label: 'Poniedziałek – piątek', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '17:00' },
    { label: 'Sobota', days: ['Saturday'], opens: '08:00', closes: '13:00' },
  ],
  hoursNote: 'Niedziela: nieczynne. Telefon odbieramy też na budowach.',

  // Autor projektu – do stopki
  author: '[DO UZUPEŁNIENIA]',
  authorUrl: '',

  // Web3Forms: wklej klucz dostępu. Pusty klucz = tryb demo (formularz nic nie wysyła).
  web3formsKey: '',

  // --- Liczby DEMO (przykładowe, nie są faktami) ---
  stats: [
    { value: 14, suffix: '', label: 'lat na rynku' },
    { value: 380, suffix: '+', label: 'oddanych realizacji' },
    { value: 5, suffix: ' lat', label: 'gwarancji na piśmie' },
  ],
  warrantyYears: 5, // DEMO
  termWaitWeeks: '3–6', // DEMO: typowy czas oczekiwania na start prac
  deposit: '20–30%', // DEMO: zaliczka na materiały
};

// ------------------------------------------------------------
//  USŁUGI – ceny „od” są przykładowe (orientacyjne widełki rynkowe w Polsce).
//  calc: id rodzaju prac z kalkulatora, który odpowiada usłudze.
// ------------------------------------------------------------
export const services = [
  {
    id: 'mieszkania',
    title: 'Remonty mieszkań pod klucz',
    text: 'Od skucia po sprzątanie. Instalacje, ściany, podłogi, drzwi. Oddajemy mieszkanie gotowe do wniesienia mebli.',
    from: 900,
    unit: 'zł/m²',
    note: 'm² podłogi, robocizna z materiałami budowlanymi',
    calc: 'mieszkanie',
  },
  {
    id: 'lazienki',
    title: 'Łazienki pod klucz',
    text: 'Hydraulika, hydroizolacja, płytki, biały montaż. Jedna ekipa, jeden termin, zero przepychanek między fachowcami.',
    from: 2800,
    unit: 'zł/m²',
    note: 'm² podłogi łazienki, bez płytek i armatury',
    calc: 'lazienka',
  },
  {
    id: 'wykonczenia',
    title: 'Wykończenia wnętrz',
    text: 'Gładzie, malowanie, zabudowy z płyt g-k, panele i deski. Dla nowych mieszkań od dewelopera i po najemcach.',
    from: 250,
    unit: 'zł/m²',
    note: 'm² podłogi, robocizna z materiałami budowlanymi',
    calc: 'wykonczenie',
  },
  {
    id: 'domy',
    title: 'Budowa domów',
    text: 'Stan surowy i deweloperski według projektu. Kierownik budowy, dziennik, odbiory etapami.',
    from: 2400,
    unit: 'zł/m²',
    note: 'm² powierzchni użytkowej, stan surowy otwarty',
    calc: 'dom-surowy',
  },
  {
    id: 'elewacje',
    title: 'Docieplenia i elewacje',
    text: 'Styropian lub wełna, siatka, tynk. Rusztowania i zabezpieczenie posesji po naszej stronie.',
    from: 240,
    unit: 'zł/m²',
    note: 'm² ściany, z materiałem',
    calc: 'elewacja',
  },
];

// ------------------------------------------------------------
//  KALKULATOR – stawki PRZYKŁADOWE w zł za m² [od, do] dla standardu.
//  Zawierają robociznę i materiały budowlane; bez wyposażenia (płytki, armatura, drzwi, meble).
// ------------------------------------------------------------
export const calculator = {
  standards: [
    { id: 'podstawowy', label: 'Podstawowy' },
    { id: 'sredni', label: 'Średni' },
    { id: 'wysoki', label: 'Wysoki' },
  ],
  types: [
    { id: 'mieszkanie', label: 'Remont mieszkania', area: 'm² podłogi', min: 15, max: 200, def: 54, rates: { podstawowy: [900, 1200], sredni: [1200, 1600], wysoki: [1600, 2200] } },
    { id: 'lazienka', label: 'Łazienka pod klucz', area: 'm² podłogi', min: 2, max: 20, def: 6, rates: { podstawowy: [2800, 3600], sredni: [3600, 4600], wysoki: [4600, 6500] } },
    { id: 'wykonczenie', label: 'Wykończenie wnętrz', area: 'm² podłogi', min: 15, max: 250, def: 60, rates: { podstawowy: [250, 400], sredni: [400, 600], wysoki: [600, 900] } },
    { id: 'dom-surowy', label: 'Dom – stan surowy', area: 'm² pow. użytkowej', min: 60, max: 300, def: 140, rates: { podstawowy: [2400, 2900], sredni: [2900, 3400], wysoki: [3400, 4200] } },
    { id: 'dom-deweloperski', label: 'Dom – stan deweloperski', area: 'm² pow. użytkowej', min: 60, max: 300, def: 140, rates: { podstawowy: [4300, 5000], sredni: [5000, 5900], wysoki: [5900, 7200] } },
    { id: 'elewacja', label: 'Docieplenie i elewacja', area: 'm² ściany', min: 50, max: 600, def: 220, rates: { podstawowy: [240, 300], sredni: [300, 380], wysoki: [380, 500] } },
  ],
  note: 'Zawiera robociznę i materiały budowlane, bez wyposażenia (płytki, armatura, drzwi, meble). Dokładną cenę podajemy po bezpłatnych oględzinach i pomiarze – na piśmie, w umowie.',
};

// ------------------------------------------------------------
//  DLACZEGO MY – konkrety, nie slogany
// ------------------------------------------------------------
export const reasons = [
  { title: 'Umowa na piśmie. Stała cena.', text: 'Cena z umowy to cena na fakturze. Dopłata tylko za prace, które sam zlecisz – zawsze aneksem.' },
  { title: 'Harmonogram z datami', text: 'Dostajesz rozpiskę etapów z datami. Kara umowna za nasze opóźnienie jest zapisana w umowie.' },
  { title: 'Jedna osoba kontaktowa', text: 'Kierownik prac odbiera telefon i odpowiada za całość. Nie szukasz, kto co robi.' },
  { title: 'Porządek i sprzątanie', text: 'Zabezpieczamy klatkę i podłogi. Gruz wywozimy na bieżąco. Po odbiorze sprzątamy do czysta.' },
  { title: `Gwarancja ${site.warrantyYears} lat`, text: 'Gwarancja na piśmie. Usterkę zgłaszasz telefonicznie, przyjeżdżamy w ciągu 7 dni roboczych.' },
];

// ------------------------------------------------------------
//  JAK PRACUJEMY – 5 kroków
// ------------------------------------------------------------
export const steps = [
  { title: 'Telefon', text: 'Krótka rozmowa: co, gdzie, kiedy. Umawiamy oględziny.' },
  { title: 'Oględziny i pomiar', text: 'Przyjeżdżamy, mierzymy, sprawdzamy instalacje. Bezpłatnie.' },
  { title: 'Wycena i umowa', text: 'Kosztorys w 3 dni robocze. Umowa ze stałą ceną i datami.' },
  { title: 'Realizacja', text: 'Pracujemy według harmonogramu. Co tydzień raport ze zdjęciami.' },
  { title: 'Odbiór i gwarancja', text: 'Odbieramy razem z listą kontrolną. Dostajesz gwarancję na piśmie.' },
];

// ------------------------------------------------------------
//  OBSZAR DZIAŁANIA – miejscowości PRZYKŁADOWE
// ------------------------------------------------------------
export const area = [
  { ring: 'do 15 km', places: ['Miasto', 'Nowa Wieś', 'Stare Pole', 'Dębina'] },
  { ring: 'do 30 km', places: ['Lipowo', 'Kamionka', 'Zalesie', 'Brzozowo'] },
  { ring: 'do 50 km', places: ['Górki', 'Olszyny', 'Wola Mała', 'Borki'] },
];

// ------------------------------------------------------------
//  FAQ
// ------------------------------------------------------------
export const faq = [
  { q: 'Jak długo czeka się na termin?', a: `Zwykle ${site.termWaitWeeks} tygodni od podpisania umowy. Termin startu i zakończenia wpisujemy do umowy. Oględziny umawiamy w ciągu kilku dni.` },
  { q: 'Czy trzeba płacić zaliczkę?', a: `Tak, ${site.deposit} wartości umowy – na zakup materiałów. Resztę rozliczamy etapami, po odbiorze każdego z nich. Nigdy z góry za całość.` },
  { q: 'Kto kupuje materiały?', a: 'Jak wolisz. Możemy kupić wszystko sami (mamy rabaty w hurtowniach) albo pracować na Twoich materiałach. Wyposażenie, np. płytki i armaturę, zwykle wybierasz Ty, a my doradzamy i przywozimy.' },
  { q: 'Czy muszę się wyprowadzić na czas remontu?', a: 'Przy remoncie całego mieszkania – zalecamy. Przy łazience lub jednym pokoju nie trzeba: zabezpieczamy resztę mieszkania folią i codziennie sprzątamy po pracy.' },
  { q: 'Czy wystawiacie fakturę VAT?', a: 'Tak, zawsze. Na remonty mieszkań i domów do 150 m² zwykle obowiązuje VAT 8%. Dokładną stawkę podajemy w wycenie.' },
  { q: 'Jaka jest gwarancja i jak zgłosić usterkę?', a: `${site.warrantyYears} lat gwarancji na wykonane prace, na piśmie. Usterkę zgłaszasz telefonicznie lub mailem, przyjeżdżamy w ciągu 7 dni roboczych.` },
];

// Rodzaje prac w formularzu (pierwsze wartości = typy z kalkulatora)
export const formWorkTypes = [
  ...calculator.types.map((t) => ({ id: t.id, label: t.label })),
  { id: 'inne', label: 'Inne / nie wiem jeszcze' },
];
