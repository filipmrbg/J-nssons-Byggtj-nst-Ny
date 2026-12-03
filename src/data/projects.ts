import images from './images';

export type FilterGroup =
  | 'Alla'
  | 'Nybyggnation'
  | 'Tillbyggnad & Uterum'
  | 'Bastu & Snickeri'
  | 'Tak & Badrum';

export interface ProjectItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  category: string;
  location: string;
  filterGroup: Exclude<FilterGroup, 'Alla'>;
  objectPosition?: string;
}

export const filterGroups: FilterGroup[] = [
  'Alla',
  'Nybyggnation',
  'Tillbyggnad & Uterum',
  'Bastu & Snickeri',
  'Tak & Badrum',
];

export const projects: ProjectItem[] = [
  {
    id: '13',
    image: images.gallery[12]?.url || '/gallery/gallery-13.jpg',
    alt: 'Vinterbonad tillbyggnad och uterum med fasadbelysning - Jönssons Byggtjänst AB',
    title: 'Vinterbonad tillbyggnad',
    description: 'Isolerad tillbyggnad med stora fönsterpartier och integrerad fasadbelysning',
    category: 'Tillbyggnad',
    location: 'Umeå med omnejd',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 50%',
  },
  {
    id: '15',
    image: images.gallery[14]?.url || '/gallery/gallery-15.jpg',
    alt: 'Nybyggt uterum invändigt med braskamin och spotlights - Jönssons Byggtjänst AB',
    title: 'Uterum med braskamin & ryggåstak',
    description: 'Invändigt färdigställt uterum med ryggåstak, infällda spotlights, golv och kamin',
    category: 'Uterum',
    location: 'Umeå med omnejd',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 44%',
  },
  {
    id: '14',
    image: images.gallery[13]?.url || '/gallery/gallery-14.jpg',
    alt: 'Isolerat uterum exteriört med stående panel och belysning - Jönssons Byggtjänst AB',
    title: 'Isolerat uterum exteriört',
    description: 'Nybyggd tillbyggnad med stående vit träpanel, takfotsspotlights och sockel',
    category: 'Uterum',
    location: 'Umeå med omnejd',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 46%',
  },
  {
    id: '7',
    image: images.gallery[6]?.url || '/gallery/gallery-7.jpg',
    alt: 'Nyproduktion av fritidshus - Jönssons Byggtjänst AB',
    title: 'Nyproduktion av fritidshus',
    description: 'Nybyggd trävilla med stora gavelpartier och stående träpanel',
    category: 'Nybyggnation',
    location: 'Västerbotten',
    filterGroup: 'Nybyggnation',
    objectPosition: 'center 25%',
  },
  {
    id: '8',
    image: images.gallery[7]?.url || '/gallery/gallery-8.jpg',
    alt: 'Uterum och altan under tak - Jönssons Byggtjänst AB',
    title: 'Uterum & altan under tak',
    description: 'Nybyggt inglasat uterum och skyddad uteplats i klassisk stil',
    category: 'Uterum',
    location: 'Umeå med omnejd',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 42%',
  },
  {
    id: '10',
    image: images.gallery[9]?.url || '/gallery/gallery-10.jpg',
    alt: 'Bastu och relax - Jönssons Byggtjänst AB',
    title: 'Bastu & relax',
    description: 'Platsbyggd bastu med glasdörr, vedeldat aggregat och furupanel',
    category: 'Bastu',
    location: 'Umeå med omnejd',
    filterGroup: 'Bastu & Snickeri',
    objectPosition: 'center 55%',
  },
  {
    id: '11',
    image: images.gallery[10]?.url || '/gallery/gallery-11.jpg',
    alt: 'Stomresning och montage - Jönssons Byggtjänst AB',
    title: 'Stomresning & montage',
    description: 'Effektivt montage av stomme och takkonstruktion med kran',
    category: 'Montage',
    location: 'Västerbotten',
    filterGroup: 'Nybyggnation',
    objectPosition: 'center 42%',
  },
  {
    id: '9',
    image: images.gallery[8]?.url || '/gallery/gallery-9.jpg',
    alt: 'Tillbyggnad med skjutpartier - Jönssons Byggtjänst AB',
    title: 'Tillbyggnad & uterum',
    description: 'Tillbyggnad med spröjsade fönster, skjutpartier och trätrall',
    category: 'Tillbyggnad',
    location: 'Umeå med omnejd',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 58%',
  },
  {
    id: '12',
    image: images.gallery[11]?.url || '/gallery/gallery-12.jpg',
    alt: 'Nyproduktion i fjällmiljö - Jönssons Byggtjänst AB',
    title: 'Nyproduktion i fjällmiljö',
    description: 'Komplett stomresning och nybyggnation på plats',
    category: 'Nybyggnation',
    location: 'Västerbotten',
    filterGroup: 'Nybyggnation',
    objectPosition: 'center 46%',
  },
  {
    id: '1',
    image: images.gallery[0]?.url || '/gallery/gallery-1.jpg',
    alt: 'Garage i Obbola - Jönssons Byggtjänst AB',
    title: 'Garage i Obbola',
    description: 'Nybyggnation av garage i Obbola',
    category: 'Nybyggnation',
    location: 'Obbola',
    filterGroup: 'Nybyggnation',
  },
  {
    id: '2',
    image: images.gallery[1]?.url || '/gallery/gallery-2.jpg',
    alt: 'Takbyte - Jönssons Byggtjänst AB',
    title: 'Takbyte',
    description: 'Renovering av tak och takbyte med nytt plåttak',
    category: 'Tak',
    location: 'Umeå med omnejd',
    filterGroup: 'Tak & Badrum',
  },
  {
    id: '3',
    image: images.gallery[2]?.url || '/gallery/gallery-3.jpg',
    alt: 'Bastubygge - Jönssons Byggtjänst AB',
    title: 'Bastubygge',
    description: 'Platsbyggd bastu med ljust trä och vedeldat aggregat',
    category: 'Bastu',
    location: 'Umeå med omnejd',
    filterGroup: 'Bastu & Snickeri',
  },
  {
    id: '4',
    image: images.gallery[3]?.url || '/gallery/gallery-4.jpg',
    alt: 'Renovering av badrum - Jönssons Byggtjänst AB',
    title: 'Renovering av badrum',
    description: 'Badrum och helrenovering av våtrum',
    category: 'Badrum',
    location: 'Umeå',
    filterGroup: 'Tak & Badrum',
  },
  {
    id: '5',
    image: images.gallery[4]?.url || '/gallery/gallery-5.jpg',
    alt: 'Farstukvist och Entré - Jönssons Byggtjänst AB',
    title: 'Farstukvist och Entré',
    description: 'Nybyggd farstukvist med snickarglädje och trätrappa',
    category: 'Snickeri',
    location: 'Västerbotten',
    filterGroup: 'Bastu & Snickeri',
  },
  {
    id: '6',
    image: images.gallery[5]?.url || '/gallery/gallery-6.jpg',
    alt: 'Utbyggnad i Borgafjäll - Jönssons Byggtjänst AB',
    title: 'Utbyggnad i Borgafjäll',
    description: 'Utbyggnad av fritidshus med stora utsiktspartier i Borgafjäll',
    category: 'Tillbyggnad',
    location: 'Borgafjäll',
    filterGroup: 'Tillbyggnad & Uterum',
  },
];

export default projects;
