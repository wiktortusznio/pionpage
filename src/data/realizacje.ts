// ============================================================
//  REALIZACJE – dane PRZYKŁADOWE (marka fikcyjna, projekt koncepcyjny).
//  Zdjęcia: public/zdjecia/<slug>-przed / -po / -galeria-1..3 (patrz ZDJECIA.md).
//  page: true = realizacja ma własną podstronę /realizacje/<slug>/
// ============================================================

export type Category = 'mieszkania' | 'lazienki' | 'domy' | 'elewacje';

export const categories: { id: Category; label: string }[] = [
  { id: 'mieszkania', label: 'Mieszkania' },
  { id: 'lazienki', label: 'Łazienki' },
  { id: 'domy', label: 'Domy' },
  { id: 'elewacje', label: 'Elewacje' },
];

export interface Project {
  slug: string;
  title: string;
  category: Category;
  place: string;
  area: number;
  areaLabel: string;
  duration: string;
  lead: string;
  altBefore: string;
  altAfter: string;
  page: boolean;
  seoTitle?: string;
  seoDescription?: string;
  scope?: string[];
  challenge?: string;
  solution?: string;
  gallery?: string[]; // opisy zdjęć galerii (alt)
}

export const projects: Project[] = [
  {
    slug: 'lazienka-pod-klucz-6m2',
    title: 'Łazienka pod klucz 6 m²',
    category: 'lazienki',
    place: 'Miasto, blok z lat 80.',
    area: 6,
    areaLabel: '6 m²',
    duration: '15 dni roboczych',
    lead: 'Wanna zamieniona na prysznic walk-in. Nowe piony, wentylacja i ogrzewanie podłogowe.',
    altBefore: 'Stara łazienka w bloku: wanna, zniszczone płytki w kolorze beżu',
    altAfter: 'Ta sama łazienka po remoncie: prysznic walk-in, jasne płytki wielkoformatowe',
    page: true,
    seoTitle: 'Łazienka pod klucz 6 m² w bloku – realizacja | PION Miasto',
    seoDescription: 'Remont łazienki 6 m² pod klucz w 15 dni: nowe instalacje, prysznic walk-in, ogrzewanie podłogowe. Przykładowa realizacja. Projekt koncepcyjny – marka fikcyjna.',
    scope: [
      'Skucie płytek i demontaż wanny, wywóz gruzu',
      'Nowe podejścia wod.-kan., wymiana odcinka pionu w uzgodnieniu ze spółdzielnią',
      'Hydroizolacja podłogi i strefy prysznica',
      'Odpływ liniowy, brodzik w posadzce, szkło 120 cm',
      'Elektryczne ogrzewanie podłogowe, nowy wentylator z czujnikiem wilgoci',
      'Płytki 60×120, biały montaż, lustro z oświetleniem',
    ],
    challenge: 'Krzywe ściany (do 3 cm odchyłki) i stary żeliwny pion w złym stanie. Klientka pracuje z domu, więc hałas tylko w ustalonych godzinach.',
    solution: 'Ściany wyrównaliśmy płytą cementową na stelażu, co dało też miejsce na wnękę. Pion wymieniliśmy w jeden dzień z hydraulikiem spółdzielni. Kucie zamknęliśmy w 2 dniach, w godzinach 9–15.',
    gallery: ['Odpływ liniowy i posadzka z płytek wielkoformatowych', 'Wnęka w ścianie prysznica z podświetleniem', 'Szafka podumywalkowa i lustro z oświetleniem'],
  },
  {
    slug: 'remont-mieszkania-54m2',
    title: 'Remont mieszkania 54 m²',
    category: 'mieszkania',
    place: 'Nowa Wieś, kamienica',
    area: 54,
    areaLabel: '54 m²',
    duration: '7 tygodni',
    lead: 'Remont generalny 2-pokojowego mieszkania w kamienicy. Nowa elektryka, otwarta kuchnia, odnowione deski.',
    altBefore: 'Pokój w starej kamienicy przed remontem: stare tapety, zniszczona podłoga',
    altAfter: 'Ten sam pokój po remoncie: jasne ściany, odnowiona podłoga z desek, otwarta kuchnia',
    page: true,
    seoTitle: 'Remont mieszkania 54 m² pod klucz – realizacja | PION Miasto',
    seoDescription: 'Remont generalny mieszkania 54 m² w kamienicy w 7 tygodni: elektryka, otwarta kuchnia, renowacja desek. Przykładowa realizacja. Projekt koncepcyjny – marka fikcyjna.',
    scope: [
      'Demontaż starych instalacji, tapet i ścianki działowej',
      'Nowa instalacja elektryczna z rozdzielnicą, 42 punkty',
      'Tynki, gładzie i malowanie, sufity podwieszane w korytarzu',
      'Renowacja desek sosnowych: cyklinowanie i olejowanie',
      'Otwarta kuchnia: podejścia, płytki, montaż zabudowy',
      'Wymiana drzwi wewnętrznych, listwy, sprzątanie końcowe',
    ],
    challenge: 'Kamienica z drewnianymi stropami, wąska klatka i sąsiedzi za ścianą. Termin był sztywny: wprowadzka po wypowiedzeniu najmu.',
    solution: 'Wzmocniliśmy belkę nad otworem po ściance według projektu konstruktora. Materiały wnosiliśmy w małych partiach, klatkę zabezpieczyliśmy folią i sprzątaliśmy codziennie. Odbiór 2 dni przed terminem z umowy.',
    gallery: ['Otwarta kuchnia połączona z salonem', 'Odnowiona podłoga z desek sosnowych', 'Korytarz z sufitem podwieszanym i oświetleniem'],
  },
  {
    slug: 'dom-stan-deweloperski-140m2',
    title: 'Dom do stanu deweloperskiego 140 m²',
    category: 'domy',
    place: 'Lipowo',
    area: 140,
    areaLabel: '140 m²',
    duration: '9 miesięcy',
    lead: 'Dom parterowy z poddaszem użytkowym. Od fundamentów do stanu deweloperskiego, z dociepleniem i elewacją.',
    altBefore: 'Działka budowlana z wylanymi fundamentami domu jednorodzinnego',
    altAfter: 'Ten sam dom w stanie deweloperskim: biała elewacja, grafitowe okna, dach z dachówki',
    page: true,
    seoTitle: 'Dom 140 m² do stanu deweloperskiego – realizacja | PION Miasto',
    seoDescription: 'Budowa domu 140 m² od fundamentów do stanu deweloperskiego w 9 miesięcy: konstrukcja, dach, instalacje, tynki, wylewki, elewacja. Przykładowa realizacja. Projekt koncepcyjny – marka fikcyjna.',
    scope: [
      'Fundamenty, ściany z bloczków silikatowych, strop i więźba',
      'Dach z dachówki ceramicznej, rynny, okna trzyszybowe',
      'Instalacje: elektryczna, wod.-kan., ogrzewanie podłogowe, rekuperacja',
      'Tynki gipsowe maszynowe i wylewki anhydrytowe',
      'Docieplenie 20 cm i tynk silikonowy',
      'Odbiory etapowe z inspektorem nadzoru inwestora',
    ],
    challenge: 'Wysoki poziom wód gruntowych na działce i zima w środku harmonogramu.',
    solution: 'Drenaż opaskowy i izolacja przeciwwodna fundamentów według projektu. Stan surowy zamknięty przed mrozami, prace wewnętrzne zimą przy ogrzewaniu budowlanym. Dom oddany zgodnie z harmonogramem z umowy.',
    gallery: ['Wnętrze domu w stanie deweloperskim: tynki i wylewki', 'Poddasze użytkowe z oknami dachowymi', 'Elewacja od strony ogrodu z dużym przeszkleniem'],
  },
  {
    slug: 'docieplenie-domu-220m2',
    title: 'Docieplenie i elewacja 220 m²',
    category: 'elewacje',
    place: 'Kamionka',
    area: 220,
    areaLabel: '220 m² ściany',
    duration: '4 tygodnie',
    lead: 'Dom z lat 90. Styropian grafitowy 15 cm, nowe parapety i tynk w dwóch kolorach.',
    altBefore: 'Dom z lat 90. przed dociepleniem: szary, popękany tynk',
    altAfter: 'Ten sam dom po dociepleniu: nowa elewacja w jasnym i grafitowym kolorze',
    page: false,
  },
  {
    slug: 'kawalerka-38m2',
    title: 'Kawalerka 38 m² pod wynajem',
    category: 'mieszkania',
    place: 'Stare Pole, blok',
    area: 38,
    areaLabel: '38 m²',
    duration: '5 tygodni',
    lead: 'Odświeżenie pod najem: łazienka, podłogi, malowanie, aneks kuchenny. Właściciel mieszka za granicą – raporty co tydzień.',
    altBefore: 'Kawalerka przed remontem: zniszczone panele i stara kuchnia',
    altAfter: 'Ta sama kawalerka po remoncie: jasne wnętrze, nowa podłoga i aneks kuchenny',
    page: false,
  },
  {
    slug: 'lazienka-4m2-prysznic',
    title: 'Łazienka 4 m² z prysznicem',
    category: 'lazienki',
    place: 'Dębina, dom',
    area: 4,
    areaLabel: '4 m²',
    duration: '10 dni roboczych',
    lead: 'Mała łazienka na poddaszu. Stelaż podtynkowy, prysznic pod skosem, płytki w jodełkę.',
    altBefore: 'Mała łazienka na poddaszu przed remontem: stara kabina prysznicowa',
    altAfter: 'Ta sama łazienka po remoncie: prysznic pod skosem i płytki w jodełkę',
    page: false,
  },
];

export const projectsWithPage = projects.filter((p) => p.page);
