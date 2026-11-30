export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  heroText: string;
  detailedDescription: string;
  heroImage: string;
  image: string;
  imagePosition?: string;
  href: string;
  tag?: string;
  badge?: string;
  highlights?: string[];
  sections?: Array<{
    heading?: string;
    text?: string;
    image?: string;
    bullets?: string[];
    subsections?: Array<{
      subheading: string;
      text: string;
    }>;
  }>;
  faq?: FAQItem[];
  iconName?: string;
  features?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export const services: ServiceItem[] = [
  {
    slug: 'nybyggnation',
    title: 'Nybyggnation',
    shortDescription: 'Kundanpassade villor, garage, attefallshus och förrådsbyggnader byggda i lösvirke från stabil grund till färdigt tak.',
    heroText: 'Förverkliga ditt nybygge i Umeå och Västerbotten, från stabil grund och stomme till inflyttningsklart hus.',
    detailedDescription: `Vill du bygga ett kundanpassat bostadshus, ett rymligt garage eller ett nytt attefallshus? Hos Jönssons Byggtjänst AB bygger vi i lösvirke med precision och yrkesstolthet utifrån dina ritningar och önskemål.

Vi hjälper dig genom hela byggprocessen med energieffektiva konstruktioner, noggrant utvalda material och konstruktioner anpassade för det norrländska klimatet.`,
    heroImage: '/gallery/gallery-7.jpg',
    image: '/gallery/gallery-7.jpg',
    imagePosition: 'center 25%',
    href: '/tjanster#nybyggnation',
    tag: 'Nybyggnation',
    badge: 'Lösvirkesbygge',
    highlights: [
      'Skräddarsydda villor, garage och attefallshus',
      'Fritidshus och förrådsbyggnader',
      'Gediget hantverk i lösvirke från grund till tak',
      'Hjälp med ritningar och bygglovsunderlag',
    ],
    faq: [
      {
        question: 'Hur lång tid tar en nybyggnation eller ett garage?',
        answer: 'Ett nyckelfärdigt garage eller attefallshus tar vanligtvis mellan 4 och 8 veckor från byggstart till färdigställande, medan en villa planeras med en tydlig etappindelad tidsplan.',
      },
      {
        question: 'Hjälper ni till med bygglov och anmälan?',
        answer: 'Ja, vi bistår med kompletta ritningsunderlag för bygglov eller anmälan till kommunen.',
      },
    ],
  },
  {
    slug: 'renovering',
    title: 'Renovering',
    shortDescription: 'Gediget hantverk inom kök, badrum, ytskikt och fönsterbyten med fullt fokus på finish och kvalitet.',
    heroText: 'Förvandla ditt hem med noggrant hantverk och professionell renovering i Umeå och Västerbotten.',
    detailedDescription: `Planerar du att renovera köket, badrummet eller göra en genomgripande renovering av hela bostaden? Jönssons Byggtjänst AB hjälper dig genom hela processen med stor yrkesstolthet.

Vi utför allt från köksmontage och certifierade våtrumsarbeten till golvläggning, fönsterbyten och snickerier. Som privatperson nyttjar du 30 % ROT-avdrag direkt på fakturan.`,
    heroImage: '/gallery/gallery-4.jpg',
    image: '/gallery/gallery-4.jpg',
    imagePosition: 'center 55%',
    href: '/tjanster#renovering',
    tag: 'Renovering',
    badge: 'ROT-avdrag 30%',
    highlights: [
      'Köksrenovering och montage',
      'Badrum och certifierade våtrum',
      'Golvläggning och finsnickeri',
      'Fönster- och dörrbyten',
    ],
    faq: [
      {
        question: 'Hur fungerar ROT-avdraget vid renovering?',
        answer: 'Som privatperson kan du dra av 30 % av arbetskostnaden upp till 50 000 kr per person och år. Vi sköter all administration direkt med Skatteverket och drar beloppet på fakturan.',
      },
      {
        question: 'Kan man bo kvar under renoveringstiden?',
        answer: 'Vid mindre renoveringar går det alldeles utmärkt. Vid större projekt planerar vi arbetet i etapper så att din vardag påverkas så lite som möjligt.',
      },
    ],
  },
  {
    slug: 'tillbyggnad',
    title: 'Montage och Tillbyggnad',
    shortDescription: 'Fler kvadratmeter boyta, inglasade uterum, rymliga altaner, fasadbyten och takarbeten.',
    heroText: 'Skapa mer plats att leva på med kundanpassade tillbyggnader och montage i Umeå med omnejd.',
    detailedDescription: `Behöver du större boyta, ett extra rum eller en rymlig altan? En genomtänkt tillbyggnad är det bästa sättet att öka både trivsel och fastighetsvärde.

Vi utför stommontering, fasadarbeten, tak och tillbyggnader som harmonierar med fastighetens befintliga stil och arkitektur.`,
    heroImage: '/gallery/gallery-8.jpg',
    image: '/gallery/gallery-8.jpg',
    imagePosition: 'center 42%',
    href: '/tjanster#tillbyggnad',
    tag: 'Tillbyggnad',
    badge: 'Kundanpassat',
    highlights: [
      'Utbyggnad av villa och fritidshus',
      'Altaner, trädäck och verandor',
      'Fasadbyte och takarbeten',
      'Stommontering och fönstermontage',
    ],
    faq: [
      {
        question: 'Krävs det bygglov för tillbyggnad?',
        answer: 'Mindre tillbyggnader upp till 15 kvm (attefallsutbyggnad) och altaner under vissa höjder kan ofta utföras utan bygglov. Vi hjälper dig med alla nödvändiga handlingar.',
      },
    ],
  },
  {
    slug: 'totalentreprenad',
    title: 'Betong och Totalentreprenad',
    shortDescription: 'Ett samlat helhetsansvar från betongplatta och grundläggning till godkänt och nyckelfärdigt resultat.',
    heroText: 'Bekymmersfritt byggande med en enda kontaktperson för grund, betong och byggnation.',
    detailedDescription: `Med totalentreprenad från Jönssons Byggtjänst AB slipper du samordna snickare, elektriker, rörmokare och betongarbetare på egen hand.

Alexander Jönsson är din personliga projektledare genom hela projektet. Vi tar det fulla ansvaret för planering, kvalitet och genomförande med fasta priser och tydliga tidsplaner.`,
    heroImage: '/gallery/gallery-11.jpg',
    image: '/gallery/gallery-11.jpg',
    imagePosition: 'center 42%',
    href: '/tjanster#totalentreprenad',
    tag: 'Totalentreprenad',
    badge: '100% Trygghet',
    highlights: [
      'En enda projektledare (Alexander Jönsson)',
      'Betonggjutning, platta på mark och grunder',
      'Full samordning av el, VVS, snickeri och måleri',
      'Tydlig tidsplan och fast pris',
    ],
    faq: [
      {
        question: 'Vad innebär totalentreprenad för mig som beställare?',
        answer: 'Du har endast ett avtal och en kontaktperson. Vi leder och ansvarar för alla moment och yrkesgrupper så att hela bygget flyter på tryggt och enligt tidsplan.',
      },
      {
        question: 'Utför ni även betong- och grundarbeten?',
        answer: 'Ja, vi har stor erfarenhet av betonggjutning, armering och grundläggning för såväl garage och villor som tillbyggnader.',
      },
    ],
  },
];

export default services;
