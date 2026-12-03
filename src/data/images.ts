/**
 * CENTRALIZED IMAGE CONFIGURATION
 *
 * All images used across the template are defined here.
 * To customize for a new company: replace the URLs below.
 */

export interface ImageSlot {
  url: string;
  alt: string;
  objectPosition?: string;
}

export interface SiteImages {
  logo: ImageSlot;
  logoDark?: ImageSlot;
  hero: {
    background: ImageSlot;
    slides?: ImageSlot[];
  };
  services: {
    nybyggnation?: ImageSlot;
    smahusbyggnation?: ImageSlot;
    renovering?: ImageSlot;
    ombyggnation?: ImageSlot;
    totalentreprenad?: ImageSlot;
    [key: string]: ImageSlot | undefined;
  };
  gallery: ImageSlot[];
  cta: {
    banner: ImageSlot;
    midSection: ImageSlot;
  };
  about: {
    hero: ImageSlot;
    teamMember: ImageSlot;
  };
  whyChooseUs: ImageSlot;
  ideaToResult: ImageSlot;
  portfolio: {
    image: ImageSlot;
    title: string;
    category: string;
  }[];
  servicePages: {
    markarbete: {
      hero: ImageSlot;
      section1: ImageSlot;
      section2: ImageSlot;
    };
    dranering: {
      hero: ImageSlot;
      section1: ImageSlot;
      section2: ImageSlot;
    };
    betong: {
      hero: ImageSlot;
      section1: ImageSlot;
      section2: ImageSlot;
    };
  };
}

const images: SiteImages = {
  logo: {
    url: '/logo.png',
    alt: 'Jönssons Byggtjänst AB',
  },
  logoDark: {
    url: '/logo-dark.png',
    alt: 'Jönssons Byggtjänst AB',
  },

  hero: {
    background: {
      url: '/gallery/gallery-7.jpg',
      alt: 'Jönssons Byggtjänst AB nyproduktion renovering montage och betong i Umeå och Västerbotten',
    },
    slides: [
      {
        url: '/gallery/gallery-7.jpg',
        alt: 'Nyproduktion av modern trävilla med stora gavelpartier - Jönssons Byggtjänst AB',
        objectPosition: 'center 30%',
      },
      {
        url: '/gallery/gallery-13.jpg',
        alt: 'Vinterbonat uterum och tillbyggnad med Jönssons Byggtjänst AB på plats i Umeå',
        objectPosition: 'center 50%',
      },
      {
        url: '/gallery/gallery-15.jpg',
        alt: 'Invändigt nybyggt uterum med braskamin, spotlights och stora glaspartier - Jönssons Byggtjänst AB',
        objectPosition: 'center 44%',
      },
      {
        url: '/gallery/gallery-8.jpg',
        alt: 'Nybyggt inglasat uterum och altan under tak - Jönssons Byggtjänst AB',
        objectPosition: 'center 42%',
      },
      {
        url: '/gallery/gallery-2.jpg',
        alt: 'Takbyte och plåttak i Västerbotten - Jönssons Byggtjänst AB',
        objectPosition: 'center 55%',
      },
      {
        url: '/gallery/gallery-1.jpg',
        alt: 'Nybyggnation av garage i Obbola - Jönssons Byggtjänst AB',
        objectPosition: 'center 45%',
      },
      {
        url: '/gallery/gallery-10.jpg',
        alt: 'Platsbyggd bastu med glasdörr och vedeldat aggregat - Jönssons Byggtjänst AB',
        objectPosition: 'center 55%',
      },
      {
        url: '/gallery/gallery-11.jpg',
        alt: 'Stomresning och montage med kran - Jönssons Byggtjänst AB',
        objectPosition: 'center 42%',
      },
      {
        url: '/gallery/gallery-5.jpg',
        alt: 'Nybyggd farstukvist och entré med snickarglädje - Jönssons Byggtjänst AB',
        objectPosition: 'center 45%',
      },
    ],
  },

  services: {
    nybyggnation: {
      url: '/gallery/gallery-7.jpg',
      alt: 'Nybyggnation och lösvirkeshus i Umeå och Västerbotten',
    },
    smahusbyggnation: {
      url: '/gallery/gallery-7.jpg',
      alt: 'Småhusbyggnation, garage och attefallshus i Västerbotten',
    },
    renovering: {
      url: '/gallery/gallery-4.jpg',
      alt: 'Totalrenovering, kök och badrum i Umeå',
    },
    ombyggnation: {
      url: '/gallery/gallery-8.jpg',
      alt: 'Montage, tak och tillbyggnad i Västerbotten',
    },
    totalentreprenad: {
      url: '/gallery/gallery-11.jpg',
      alt: 'Totalentreprenad och betongarbeten i Umeå',
    },
  },

  gallery: [
    {
      url: '/gallery/gallery-1.jpg',
      alt: 'Jönssons Byggtjänst AB nyproduktion och byggnation i Umeå',
    },
    {
      url: '/gallery/gallery-2.jpg',
      alt: 'Jönssons Byggtjänst AB hantverk och snickeriarbeten',
    },
    {
      url: '/gallery/gallery-3.jpg',
      alt: 'Jönssons Byggtjänst AB betonggjutning och grundarbete',
    },
    {
      url: '/gallery/gallery-4.jpg',
      alt: 'Jönssons Byggtjänst AB altanbygge och montage',
    },
    {
      url: '/gallery/gallery-5.jpg',
      alt: 'Jönssons Byggtjänst AB köksmontering och renovering',
    },
    {
      url: '/gallery/gallery-6.jpg',
      alt: 'Jönssons Byggtjänst AB färdigställt byggprojekt i Västerbotten',
    },
    {
      url: '/gallery/gallery-7.jpg',
      alt: 'Nyproduktion av modern trävilla med stora gavelpartier - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-8.jpg',
      alt: 'Nybyggt inglasat uterum och altan under tak - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-9.jpg',
      alt: 'Tillbyggnad och uterum med skjutpartier - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-10.jpg',
      alt: 'Specialbyggd bastu och relax med glasdörr och vedeldat aggregat - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-11.jpg',
      alt: 'Stomresning och montage av nybyggnation med kran - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-12.jpg',
      alt: 'Nyproduktion och stomresning i fjällmiljö - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-13.jpg',
      alt: 'Vinterbonad tillbyggnad och uterum med fasadbelysning - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-14.jpg',
      alt: 'Nybyggt vinterbonat uterum med stående träpanel och belysning - Jönssons Byggtjänst AB',
    },
    {
      url: '/gallery/gallery-15.jpg',
      alt: 'Nybyggt uterum invändigt med braskamin, ryggåstak och spotlights - Jönssons Byggtjänst AB',
    },
  ],

  cta: {
    banner: {
      url: '/gallery/gallery-9.jpg',
      alt: 'Jönssons Byggtjänst AB projekt',
    },
    midSection: {
      url: '/gallery/gallery-12.jpg',
      alt: 'Jönssons Byggtjänst AB arbetsplats Umeå',
    },
  },

  about: {
    hero: {
      url: '/about.jpg',
      alt: 'Alexander Jönsson och Jönssons Byggtjänst AB verksamhet i Umeå',
    },
    teamMember: {
      url: '/logo.png',
      alt: 'Teammedlem Jönssons Byggtjänst AB',
    },
  },

  whyChooseUs: {
    url: '/gallery/gallery-5.jpg',
    alt: 'Noggrant hantverk i detalj',
  },

  ideaToResult: {
    url: '/gallery/gallery-11.jpg',
    alt: 'Från idé till färdigt bygge i Umeå',
  },

  portfolio: [
    {
      image: {
        url: '/gallery/gallery-1.jpg',
        alt: 'Garage i Obbola - Jönssons Byggtjänst AB',
      },
      title: 'Garage i Obbola',
      category: 'Nybyggnation',
    },
    {
      image: {
        url: '/gallery/gallery-2.jpg',
        alt: 'Takbyte - Jönssons Byggtjänst AB',
      },
      title: 'Takbyte',
      category: 'Tak',
    },
    {
      image: {
        url: '/gallery/gallery-3.jpg',
        alt: 'Bastubygge - Jönssons Byggtjänst AB',
      },
      title: 'Bastubygge',
      category: 'Snickeri',
    },
    {
      image: {
        url: '/gallery/gallery-4.jpg',
        alt: 'Renovering av badrum - Jönssons Byggtjänst AB',
      },
      title: 'Renovering av badrum',
      category: 'Badrum',
    },
    {
      image: {
        url: '/gallery/gallery-5.jpg',
        alt: 'Farstukvist och Entré - Jönssons Byggtjänst AB',
      },
      title: 'Farstukvist och Entré',
      category: 'Snickeri',
    },
    {
      image: {
        url: '/gallery/gallery-6.jpg',
        alt: 'Utbyggnad i Borgafjäll - Jönssons Byggtjänst AB',
      },
      title: 'Utbyggnad',
      category: 'Tillbyggnad',
    },
    {
      image: {
        url: '/gallery/gallery-7.jpg',
        alt: 'Nyproduktion av fritidshus - Jönssons Byggtjänst AB',
      },
      title: 'Nyproduktion av fritidshus',
      category: 'Nybyggnation',
    },
    {
      image: {
        url: '/gallery/gallery-8.jpg',
        alt: 'Inglasat uterum och altan - Jönssons Byggtjänst AB',
      },
      title: 'Uterum & altan under tak',
      category: 'Tillbyggnad',
    },
    {
      image: {
        url: '/gallery/gallery-9.jpg',
        alt: 'Tillbyggnad med skjutpartier - Jönssons Byggtjänst AB',
      },
      title: 'Tillbyggnad & uterum',
      category: 'Tillbyggnad',
    },
    {
      image: {
        url: '/gallery/gallery-10.jpg',
        alt: 'Bastu och relaxavdelning - Jönssons Byggtjänst AB',
      },
      title: 'Bastu & relax',
      category: 'Snickeri',
    },
    {
      image: {
        url: '/gallery/gallery-11.jpg',
        alt: 'Stomresning och montage - Jönssons Byggtjänst AB',
      },
      title: 'Stomresning & montage',
      category: 'Montage',
    },
    {
      image: {
        url: '/gallery/gallery-12.jpg',
        alt: 'Nyproduktion i fjällmiljö - Jönssons Byggtjänst AB',
      },
      title: 'Nyproduktion i fjällmiljö',
      category: 'Nybyggnation',
    },
    {
      image: {
        url: '/gallery/gallery-13.jpg',
        alt: 'Vinterbonad tillbyggnad med fasadbelysning - Jönssons Byggtjänst AB',
      },
      title: 'Vinterbonad tillbyggnad',
      category: 'Tillbyggnad',
    },
    {
      image: {
        url: '/gallery/gallery-14.jpg',
        alt: 'Isolerat uterum med fasadbelysning - Jönssons Byggtjänst AB',
      },
      title: 'Isolerat uterum',
      category: 'Uterum',
    },
    {
      image: {
        url: '/gallery/gallery-15.jpg',
        alt: 'Uterum med braskamin och ryggåstak - Jönssons Byggtjänst AB',
      },
      title: 'Uterum med braskamin',
      category: 'Tillbyggnad',
    },
  ],

  servicePages: {
    markarbete: {
      hero: {
        url: '/gallery/gallery-12.jpg',
        alt: 'Nyproduktion och grundförberedelse i Västerbotten',
      },
      section1: {
        url: '/gallery/gallery-11.jpg',
        alt: 'Stomresning och byggnation på plats',
      },
      section2: {
        url: '/gallery/gallery-7.jpg',
        alt: 'Färdigställd nyproduktion i Västerbotten',
      },
    },
    dranering: {
      hero: {
        url: '/gallery/gallery-1.jpg',
        alt: 'Garage på gjuten betongplatta i Obbola',
      },
      section1: {
        url: '/gallery/gallery-8.jpg',
        alt: 'Uterum och altan under tak',
      },
      section2: {
        url: '/gallery/gallery-2.jpg',
        alt: 'Takbyte och plåtarbete',
      },
    },
    betong: {
      hero: {
        url: '/gallery/gallery-11.jpg',
        alt: 'Betong och totalentreprenad i Umeå',
      },
      section1: {
        url: '/gallery/gallery-1.jpg',
        alt: 'Betongplatta och nybyggnation av garage',
      },
      section2: {
        url: '/gallery/gallery-7.jpg',
        alt: 'Färdigställt byggprojekt i Västerbotten',
      },
    },
  },
};

export default images;

