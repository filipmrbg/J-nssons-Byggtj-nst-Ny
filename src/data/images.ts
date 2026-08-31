/**
 * CENTRALIZED IMAGE CONFIGURATION
 *
 * All images used across the template are defined here.
 * To customize for a new company: replace the URLs below.
 */

export interface ImageSlot {
  url: string;
  alt: string;
}

export interface SiteImages {
  logo: ImageSlot;
  logoDark?: ImageSlot;
  hero: {
    background: ImageSlot;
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
      url: '/hero-main.webp',
      alt: 'Jönssons Byggtjänst AB nyproduktion renovering montage och betong i Umeå och Västerbotten',
    },
  },

  services: {
    nybyggnation: {
      url: '/service-smahusbyggnation.webp',
      alt: 'Nybyggnation och lösvirkeshus i Umeå och Västerbotten',
    },
    smahusbyggnation: {
      url: '/service-smahusbyggnation.webp',
      alt: 'Småhusbyggnation, garage och attefallshus i Västerbotten',
    },
    renovering: {
      url: '/service-renovering.webp',
      alt: 'Totalrenovering, kök och badrum i Umeå',
    },
    ombyggnation: {
      url: '/service-ombyggnation.webp',
      alt: 'Montage, tak och tillbyggnad i Västerbotten',
    },
    totalentreprenad: {
      url: '/service-totalentreprenad.webp',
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
  ],

  cta: {
    banner: {
      url: '/hero-main.webp',
      alt: 'Jönssons Byggtjänst AB projekt',
    },
    midSection: {
      url: '/hero-main.webp',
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
    url: '/why-choose-us.webp',
    alt: 'Noggrant hantverk i detalj',
  },

  ideaToResult: {
    url: '/idea-to-result.webp',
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
  ],

  servicePages: {
    markarbete: {
      hero: {
        url: '/service-markarbete.webp',
        alt: 'Markarbete och schaktning',
      },
      section1: {
        url: '/service-markarbete.webp',
        alt: 'Förberedelse för tomtplanering',
      },
      section2: {
        url: '/hero-main.webp',
        alt: 'Arbetsplats Umeå',
      },
    },
    dranering: {
      hero: {
        url: '/service-dranering.webp',
        alt: 'Dränering av husgrund',
      },
      section1: {
        url: '/service-dranering.webp',
        alt: 'Fuktskydd och dränering',
      },
      section2: {
        url: '/hero-main.webp',
        alt: 'Dräneringsarbete',
      },
    },
    betong: {
      hero: {
        url: '/service-betong.webp',
        alt: 'Gjutning av betongplatta',
      },
      section1: {
        url: '/service-betong.webp',
        alt: 'Stenläggning och armering',
      },
      section2: {
        url: '/hero-main.webp',
        alt: 'Färdig betonggrund',
      },
    },
  },
};

export default images;

