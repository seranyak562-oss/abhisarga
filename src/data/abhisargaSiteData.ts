export interface SiteNavLink {
  label: string;
  path: string;
  shortDesc: string;
  previewImage: string;
}

export interface HeroLandmarkSlide {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  location: string;
  status: string;
  category: string;
  image: string;
  route: string;
}

export interface FeaturedDivisionCard {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  secondaryImage: string;
  route: string;
  ctaLabel: string;
}

export interface ScopePillar {
  id: string;
  index: string;
  title: string;
  headline: string;
  description: string;
  route: string;
  image: string;
  metrics: string[];
}

export interface ProjectChapter {
  index: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  image: string;
  alt: string;
  tags?: string[];
}

export interface ProjectDossier {
  slug: string;
  title: string;
  division: string;
  status: string;
  location: string;
  coordinates: string;
  year: string;
  typology: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  chapters: ProjectChapter[];
  connectivity?: string[];
  specs?: string[];
  gallery: { image: string; caption: string }[];
  nextSlug: string;
}

export interface MarqueeMarket {
  city: string;
  descriptor: string;
  region: string;
}

export interface ArchitectureDiscipline {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
}

export interface ManagementSector {
  index: string;
  title: string;
  summary: string;
  image: string;
}

export const SITE_NAV_LINKS: SiteNavLink[] = [
  {
    label: 'Construction',
    path: '/construction',
    shortDesc: 'Shloka & Pravah — Masterpieces in Steel & Concrete',
    previewImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3fde29fa729cbf36888_abhisarga%201.jpg',
  },
  {
    label: 'Development',
    path: '/development',
    shortDesc: 'The Hub — Shaping Future Skylines in Madhapur',
    previewImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf86833d4e5d7f27a40a_the%20hub%20hero.jpg',
  },
  {
    label: 'Marquee Properties',
    path: '/marquee',
    shortDesc: 'By Invitation Only — Exclusive Concept Developments',
    previewImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c3887d233119d2ae34b8_buzttz-degcft.jpeg',
  },
  {
    label: 'Architecture',
    path: '/architecture',
    shortDesc: 'From Concept to Delivery — Technical Expertise',
    previewImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
  },
  {
    label: 'Design',
    path: '/design',
    shortDesc: 'Sophisticated, Contemporary & Timeless Interiors',
    previewImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=2400',
  },
  {
    label: 'Management',
    path: '/management',
    shortDesc: 'ASC — Specialised Property Management',
    previewImage:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=90&w=2400',
  },
];

export const HERO_LANDMARKS: HeroLandmarkSlide[] = [
  {
    id: 'shloka',
    slug: 'shloka',
    name: 'Shloka',
    subtitle: 'Banjara Hills, Hyderabad',
    location: 'Banjara Hills, Hyderabad',
    status: 'Completed & Delivered',
    category: 'Construction',
    image: 'https://images.pexels.com/photos/12582115/pexels-photo-12582115.jpeg',
    route: '/projects/shloka',
  },
  {
    id: 'pravah',
    slug: 'pravah',
    name: 'Pravah',
    subtitle: 'Jubilee Hills, Hyderabad',
    location: 'Jubilee Hills, Hyderabad',
    status: 'Ongoing Project',
    category: 'Construction',
    image: 'https://images.pexels.com/photos/33762933/pexels-photo-33762933.jpeg',
    route: '/projects/pravah',
  },
  {
    id: 'marquee',
    slug: 'marquee',
    name: 'Marquee',
    subtitle: 'By Invitation Only · Global Capitals',
    location: 'London · Paris · Los Angeles · Hyderabad',
    status: 'Exclusive Concept Developments',
    category: 'Marquee Properties',
    image: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg',
    route: '/projects/marquee',
  },
  {
    id: 'the-hub',
    slug: 'the-hub',
    name: 'The Hub',
    subtitle: 'Madhapur, Hyderabad',
    location: 'Madhapur, Cyberabad, Hyderabad',
    status: 'Ongoing Commercial Landmark',
    category: 'Development',
    image: 'https://images.pexels.com/photos/19157992/pexels-photo-19157992.jpeg',
    route: '/projects/the-hub',
  },
  {
    id: 'bodhi',
    slug: 'bodhi',
    name: 'Bodhi',
    subtitle: 'Concept Sanctuary · Hyderabad',
    location: 'Hyderabad, India',
    status: 'Architectural Concept',
    category: 'Architecture & Design',
    image: 'https://images.pexels.com/photos/20602216/pexels-photo-20602216.jpeg',
    route: '/projects/bodhi',
  },
];

export const HOME_CONTENT = {
  heroTitle: 'Built on excellence.',
  heroSubtitle: 'Building success in Construction, Civil Engineering and Property Services.',
  kineticBanner: 'RE-INVENTING LUXURIOUS SPACES',
  whoWeAreKicker: 'Who We Are',
  whoWeAreHeadline: 'Crafting landmarks that redefine the way we live.',
  whoWeAreBody:
    'Abhisarga Construction is a premium real estate company providing holistic solutions across design, architecture, and development. We don’t just build structures; we curate lifestyles.',
  scopeKicker: 'Our Scope',
  scopeHeadline:
    'Synonymous with unsurpassed quality and style, creating value through integrity and innovation.',
  inquireKicker: 'Inquire',
  inquireHeadline: 'Begin your journey towards an elevated lifestyle.',
  inquireHeadquarters: 'Headquarters Hyderabad, India',
  inquireEmail: 'hello@abhisarga.in',
  inquirePhone: '+91 98765 43210',
  hyderabadCta: 'Hyderabad Advantage',
};

export const FEATURED_DIVISIONS: FeaturedDivisionCard[] = [
  {
    id: 'construction',
    title: 'Construction',
    kicker: 'Evolved Landmarks defining the skyline.',
    summary:
      'Building the future with sustainable engineering and architectural excellence.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=90&w=2400',
    secondaryImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=90&w=2400',
    route: '/construction',
    ctaLabel: 'Explore Construction',
  },
  {
    id: 'marquee',
    title: 'Marquee',
    kicker: 'By Invitation Only.',
    summary:
      'Exclusive spaces curated for the discerning few, redefining luxury living.',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c3887d233119d2ae34b8_buzttz-degcft.jpeg',
    secondaryImage: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg',
    route: '/marquee',
    ctaLabel: 'Explore Marquee',
  },
  {
    id: 'design',
    title: 'Design',
    kicker: 'Bespoke Spaces tailored to perfection.',
    summary:
      'Crafting narratives through spatial design, merging aesthetics with functionality.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=2400',
    secondaryImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
    route: '/design',
    ctaLabel: 'Explore Design',
  },
];

export const SCOPE_PILLARS: ScopePillar[] = [
  {
    id: 'advanced',
    index: '01',
    title: 'Advanced',
    headline: 'Precision Civil & Architectural Engineering',
    description:
      'Masterpieces in steel and concrete shaped through digital design, climate-conscious daylighting, and structural rigor built beyond benchmarks.',
    route: '/architecture',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
    metrics: ['Digital Structural Modeling', 'Grade-A Engineering', 'Master Planning'],
  },
  {
    id: 'reliable',
    index: '02',
    title: 'Reliable',
    headline: 'End-to-End Stewardship & Delivery',
    description:
      'From Shloka in Banjara Hills to institutional property management under ASC, our track record delivers lasting asset value with unwavering accountability.',
    route: '/management',
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=90&w=2400',
    metrics: ['Delivered Landmarks', '8 Specialised Disciplines', 'Institutional Care'],
  },
  {
    id: 'innovative',
    index: '03',
    title: 'Innovative',
    headline: 'Re-Inventing Luxurious & Commercial Spaces',
    description:
      'Commercial nuclei like The Hub and invite-only concept estates across global capitals that anticipate how discerning communities live and work.',
    route: '/development',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf86833d4e5d7f27a40a_the%20hub%20hero.jpg',
    metrics: ['Concept Developments', 'Commercial Nuclei', 'Bespoke Environments'],
  },
];

export const PROJECT_DOSSIERS: ProjectDossier[] = [
  {
    slug: 'shloka',
    title: 'SHLOKA',
    division: 'Construction',
    status: 'Completed & Delivered',
    location: 'Banjara Hills, Hyderabad',
    coordinates: '17.4156° N · 78.4347° E',
    year: 'Delivered',
    typology: 'Ultra-Luxury Landmark Residence & Mixed Address',
    tagline: 'Masterpieces in Steel & Concrete',
    summary:
      'A benchmark address in the aristocratic heart of Banjara Hills, surrounded by five-star hospitality icons and effortless international connectivity.',
    heroImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3fde29fa729cbf36888_abhisarga%201.jpg',
    heroAlt: 'Shloka architectural facade in Banjara Hills, Hyderabad',
    chapters: [
      {
        index: '01',
        kicker: 'The Location',
        title: 'Ideally Located',
        paragraphs: [
          'Positioned in the coveted enclave of Banjara Hills, Hyderabad, Shloka commands immediate proximity to the city’s foremost cultural, diplomatic, and business corridors.',
          'Every approach reflects privacy, elevation, and enduring architectural permanence tailored for distinguished ownership.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da8f783f39213c9d74_sloka%20location.jpg',
        alt: 'Shloka Banjara Hills location perspective',
      },
      {
        index: '02',
        kicker: 'The Neighbourhood',
        title: 'Global Brands',
        paragraphs: [
          'Framed by Hyderabad’s most prestigious hospitality and luxury institutions, Shloka shares its immediate neighbourhood with Hyatt, Taj, and Armani residences and lounges.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da0e98731ab9f579bb_sloka%20neighbourhood.jpg',
        alt: 'Shloka neighbourhood surrounded by Hyatt, Taj, and Armani',
        tags: ['Hyatt', 'Taj', 'Armani'],
      },
      {
        index: '03',
        kicker: 'Amenities',
        title: 'Modern Utilities',
        paragraphs: [
          'Engineered with modern-tech utilities, elite private event spaces, and direct corridor access toward Rajiv Gandhi International Airport.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da3cf70e57134ea792_sloka%20amenities.jpg',
        alt: 'Shloka modern-tech utilities and event spaces',
        tags: ['Modern-Tech Utilities', 'Elite Event Spaces', 'RG International Airport Access'],
      },
    ],
    gallery: [
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3fde29fa729cbf36888_abhisarga%201.jpg',
        caption: 'Shloka Primary Architectural Elevation',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da8f783f39213c9d74_sloka%20location.jpg',
        caption: 'Banjara Hills Street Approach',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da0e98731ab9f579bb_sloka%20neighbourhood.jpg',
        caption: 'Adjacent Global Hospitality Corridor',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b3da3cf70e57134ea792_sloka%20amenities.jpg',
        caption: 'Modern Utilities & Arrival Experience',
      },
    ],
    nextSlug: 'pravah',
  },
  {
    slug: 'pravah',
    title: 'PRAVAH',
    division: 'Construction',
    status: 'Ongoing Project',
    location: 'Jubilee Hills, Hyderabad',
    coordinates: '17.4326° N · 78.4071° E',
    year: 'Ongoing',
    typology: 'Flagship Residential Architecture',
    tagline: 'Heritage · Nature · Seamless Access',
    summary:
      'Set at the crème de la crème address of Jubilee Hills, Pravah weaves heritage sensibility with tranquil natural greenery and rapid connectivity to Madhapur and Financial District.',
    heroImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c15115df533524a2d1_pravh%20slide-1.jpg',
    heroAlt: 'Pravah facade in Jubilee Hills, Hyderabad',
    chapters: [
      {
        index: '01',
        kicker: 'The Address',
        title: 'Crème de la Crème',
        paragraphs: [
          'Located inside Jubilee Hills—long celebrated as Hyderabad’s most sought-after residential hillock—Pravah offers poised elevation, quiet leafy avenues, and enduring stature.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c139e8bd8a11806d36_plocation.jpg',
        alt: 'Pravah location in Jubilee Hills',
      },
      {
        index: '02',
        kicker: 'Connectivity',
        title: 'Seamless Access',
        paragraphs: [
          'Direct arterial links connect residents swiftly to both legacy social clubs and Hyderabad’s modern enterprise corridors.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b7407adeb06040c47150_pconnectivity.jpg',
        alt: 'Pravah seamless access to Madhapur and Financial District',
        tags: ['01 Madhapur & Banjara Hills', '02 Financial District'],
      },
      {
        index: '03',
        kicker: 'Amenities',
        title: 'Bespoke Experience',
        paragraphs: [
          'Conceived around natural contours, shaded courtyards, and craft materials that honor heritage while delivering contemporary serenity.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c0fb12cb9d20eb6517_pamenities%20(1).jpg',
        alt: 'Pravah bespoke heritage and nature amenities',
        tags: ['Heritage', 'Nature'],
      },
    ],
    gallery: [
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c15115df533524a2d1_pravh%20slide-1.jpg',
        caption: 'Pravah Architectural Study',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c139e8bd8a11806d36_plocation.jpg',
        caption: 'Jubilee Hills Setting',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b7407adeb06040c47150_pconnectivity.jpg',
        caption: 'Seamless Corridor Connectivity',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b6c0fb12cb9d20eb6517_pamenities%20(1).jpg',
        caption: 'Heritage & Landscape Integration',
      },
    ],
    nextSlug: 'the-hub',
  },
  {
    slug: 'the-hub',
    title: 'THE HUB',
    division: 'Development',
    status: 'Ongoing',
    location: 'Madhapur, Hyderabad',
    coordinates: '17.4486° N · 78.3908° E',
    year: 'Ongoing',
    typology: 'Grade-A Commercial Landmark',
    tagline: 'Shaping Future Skylines · Re-Inventing Luxurious Spaces',
    summary:
      'With “The Hub”, Abhisarga invites enterprises to experience the most coveted commercial address in Madhapur—at the very nucleus of India’s Cyber Capital.',
    heroImage:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf86833d4e5d7f27a40a_the%20hub%20hero.jpg',
    heroAlt: 'The Hub commercial landmark tower in Madhapur, Hyderabad',
    chapters: [
      {
        index: '01',
        kicker: 'Location',
        title: 'Coveted Address',
        paragraphs: [
          'With ‘The Hub’, Abhisarga invites you to experience the most coveted address in Hyderabad! Till a couple of decades back, Madhapur, the base of Cyberabad, was a small hamlet.',
          'Unrecognizable now in its current avatar, Madhapur, with its swanky skyline and busy roads, is home to the ‘who’s who’ of the global IT scene.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf8557af7f49680c49d6_hlocation.jpg',
        alt: 'Madhapur Cyberabad skyline around The Hub',
      },
      {
        index: '02',
        kicker: 'Neighbourhood',
        title: 'Global Tech Giants',
        paragraphs: [
          'With global business majors like Accenture, Westin, Oracle, Deloitte, AT&T, Infosys, Google and Wipro as some of its giant-statured neighbors, ‘The Hub’ promises to be "the place" to work in Madhapur.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf858d2299a1b03023ac_hneighbourhood.jpg',
        alt: 'Madhapur neighbourhood featuring Google, Amazon, Microsoft, and Uber campuses',
        tags: ['Google', 'Amazon', 'Microsoft', 'Uber'],
      },
      {
        index: '03',
        kicker: 'Amenities & Access',
        title: 'Nucleus of Growth',
        paragraphs: [
          'At the very nucleus of Hyderabad’s skyrocketing stature as India’s "Cyber Capital", ‘The Hub’ is located in the heart of Hyderabad’s commercial hotspot.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf85cf9462b408cf26e2_Hamenities%20(1).jpg',
        alt: 'Grade A workspace and retail core at The Hub',
      },
    ],
    connectivity: ['Gachibowli', 'Financial District', 'RG Airport'],
    specs: ['Grade A Space', 'World Class Service', 'Strong Retail Core'],
    gallery: [
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf85d8f2354c8942980b_Hub1.jpg',
        caption: 'The Hub Perspective I — Commercial Facade Geometry',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf85d8f8b5ed61dd3056_hub2.jpg',
        caption: 'The Hub Perspective II — Atrium & Retail Arrival',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954bf8531b345c8a0f8f606_hub4.jpg',
        caption: 'The Hub Perspective III — Skyline Silhouette',
      },
    ],
    nextSlug: 'marquee',
  },
  {
    slug: 'marquee',
    title: 'MARQUEE PROPERTIES',
    division: 'Marquee Properties',
    status: 'By Invitation Only',
    location: 'London · Paris · Los Angeles · Hyderabad · Delhi · Gurgaon',
    coordinates: 'Global Capitals',
    year: 'Exclusive Concept Developments',
    typology: 'High-Stature Private Estates & Trophy Assets',
    tagline: 'Starting at 100M USD · Niche World-Class Assets',
    summary:
      '“Abhisarga was ideated to be the most niche real estate player in the country, towards which we strive with every project.” Curated exclusive concept developments across six international capitals.',
    heroImage: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg',
    heroAlt: 'Abhisarga Marquee Properties architectural estate',
    chapters: [
      {
        index: '01',
        kicker: 'Private Allocation',
        title: 'By Invitation Only',
        paragraphs: [
          'Exclusive concept developments starting at 100M USD, crafted for principals, family offices, and sovereign collectors demanding architectural rarity.',
        ],
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c3887d233119d2ae34b8_buzttz-degcft.jpeg',
        alt: 'Exclusive concept real estate exterior',
        tags: ['London · Historic Estates', 'Paris · Luxury Penthouse', 'Los Angeles · Elite Enclaves'],
      },
      {
        index: '02',
        kicker: 'Indian Capitals',
        title: 'World-Class Selection',
        paragraphs: [
          'Across Hyderabad, New Delhi, and Gurugram, each asset combines diplomatic provenance with architectural authorship and discreet stewardship.',
        ],
        image: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg',
        alt: 'Luxury estate architectural exterior at dusk',
        tags: [
          'Hyderabad · Concept Residences',
          'Delhi · Prime Diplomatic',
          'Gurgaon · Commercial Landmarks',
        ],
      },
    ],
    gallery: [
      {
        image: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg',
        caption: 'Evening Architectural Study',
      },
      {
        image:
          'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c3887d233119d2ae34b8_buzttz-degcft.jpeg',
        caption: 'Concept Architecture Portfolio',
      },
      {
        image:
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=90&w=2400',
        caption: 'International Hospitality & Estate Standard',
      },
    ],
    nextSlug: 'bodhi',
  },
  {
    slug: 'bodhi',
    title: 'BODHI',
    division: 'Architecture & Design',
    status: 'Concept Commission',
    location: 'Hyderabad, India',
    coordinates: '17.3850° N · 78.4867° E',
    year: 'Portfolio Landmark',
    typology: 'Quiet Sanctuary Residence',
    tagline: 'Light, Proportion & Material Calm',
    summary:
      'Bodhi distills Abhisarga’s belief in thoughtful human-centric architecture: natural light, honest stone, and serene transitions between built form and landscape.',
    heroImage: 'https://images.pexels.com/photos/20602216/pexels-photo-20602216.jpeg',
    heroAlt: 'Bodhi serene architectural concept residence',
    chapters: [
      {
        index: '01',
        kicker: 'Spatial Poise',
        title: 'Designed for Stillness',
        paragraphs: [
          'Conceived to balance monolithic exterior lines with soft daylight filtering through layered courtyards and natural textures.',
        ],
        image:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=2400',
        alt: 'Bodhi modern villa courtyard',
        tags: ['Daylight Architecture', 'Natural Stone', 'Courtyard Living'],
      },
    ],
    gallery: [
      {
        image: 'https://images.pexels.com/photos/20602216/pexels-photo-20602216.jpeg',
        caption: 'Bodhi Facade Study',
      },
      {
        image:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=2400',
        caption: 'Bodhi Spatial Volume',
      },
    ],
    nextSlug: 'shloka',
  },
];

export const MARQUEE_MARKETS: MarqueeMarket[] = [
  { city: 'London', descriptor: 'Historic Estates', region: 'United Kingdom' },
  { city: 'Paris', descriptor: 'Luxury Penthouse', region: 'France' },
  { city: 'Los Angeles', descriptor: 'Elite Enclaves', region: 'United States' },
  { city: 'Hyderabad', descriptor: 'Concept Residences', region: 'India' },
  { city: 'Delhi', descriptor: 'Prime Diplomatic', region: 'India' },
  { city: 'Gurgaon', descriptor: 'Commercial Landmarks', region: 'India' },
];

export const ARCHITECTURE_DISCIPLINES: ArchitectureDiscipline[] = [
  {
    id: 'ideation',
    index: '01',
    title: 'Ideation and Concept',
    description:
      'Creative and technical personnel formulate original architectural narratives shaped by site culture, urban skyline context, and client ambition.',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
  },
  {
    id: 'visualisation',
    index: '02',
    title: 'Visualisation and Functionality',
    description:
      'Balancing expressive geometry with disciplined functional planning so every square foot performs effortlessly.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=90&w=2400',
  },
  {
    id: 'sustainability',
    index: '03',
    title: 'Space, Light and Sustainability',
    description:
      'Calibrating solar orientation, natural ventilation, and passive climate resilience into serene architectural volumes.',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6cc47d88115513794_architecture2.jpg',
  },
  {
    id: 'materials',
    index: '04',
    title: 'Material and Building Technology',
    description:
      'Integrating advanced steel, structural concrete, facade engineering, and enduring tactile stone assemblies.',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6bbe6ace46cec6e18_architecture3.jpg',
  },
  {
    id: 'master-planning',
    index: '05',
    title: 'Master Planning',
    description:
      'Orchestrating circulation, mixed-use density, civic edges, and multi-acre estate masterplans across dynamic cities.',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
  },
  {
    id: 'digital-design',
    index: '06',
    title: 'Architectural Drawings and Digital Design',
    description:
      'High-precision documentation, BIM coordination, and construction-ready detailing from schematic study through handover.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=90&w=2400',
  },
  {
    id: 'landscape',
    index: '07',
    title: 'Landscape Design',
    description:
      'Harmonizing indigenous planting, reflective water courts, and outdoor gathering terraces with architectural envelopes.',
    image:
      'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6cc47d88115513794_architecture2.jpg',
  },
];

export const MANAGEMENT_SECTORS: ManagementSector[] = [
  {
    index: '01',
    title: 'Luxury Hospitality',
    summary:
      'White-glove operational engineering and guest experience stewardship for flagship boutique hotels and resorts.',
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=90&w=2400',
  },
  {
    index: '02',
    title: 'Coveted Retail',
    summary:
      'Curated footfall preservation, luxury brand leasing alignment, and pristine common-area presentation.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=90&w=2400',
  },
  {
    index: '03',
    title: 'Marquee Residential',
    summary:
      'Discreet concierge estate care, preventive MEP engineering, and capital value preservation for private enclaves.',
    image: 'https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg',
  },
  {
    index: '04',
    title: 'Prime Commercial',
    summary:
      'Institutional Grade-A workspace operations designed for global enterprises across cyber and business hubs.',
    image:
      'https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=90&w=2400',
  },
];

export const MANAGEMENT_SPECIALISATIONS: string[] = [
  'Asset Strategy & Yield Optimisation',
  '24/7 Critical MEP & Facility Operations',
  'Hospitality-Grade Concierge & Security',
  'Sustainability & Energy Stewardship',
  'Tenant Relations & Curated Retail Core',
  'Preventive Lifecycle & CapEx Governance',
  'Compliance, Fire & Structural Auditing',
  'White-Glove Handover & Transition Planning',
];

export const PRIVACY_SECTIONS = [
  {
    number: '01',
    title: 'Information We Collect',
    body: 'We collect personal details you voluntarily provide when submitting project inquiries, scheduling private consultations, or requesting Marquee portfolio invitations—such as your full name, email address, phone number, and real estate division of interest.',
  },
  {
    number: '02',
    title: 'How We Use Information',
    body: 'Submitted information is used strictly by Abhisarga Group (An Ojas Venture) advisory teams to respond to your inquiry, prepare architectural or property dossiers, and coordinate scheduled consultations.',
  },
  {
    number: '03',
    title: 'Confidentiality & Non-Disclosure',
    body: 'Client discretion is foundational to our practice across private residences and commercial developments. We never sell, rent, or distribute client contact records to external third-party brokers or marketing networks.',
  },
  {
    number: '04',
    title: 'Contact & Data Requests',
    body: 'For any privacy questions, access requests, or deletion instructions, please contact our governance desk directly at contact@abhisarga.com or write to One Horizon Center, Golf Course Road, Gurugram.',
  },
];

export const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'Scope of Terms',
    body: 'By accessing or browsing the Abhisarga digital platform, you agree to comply with these Terms of Use governing all project showcases, architectural monographs, and advisory request forms operated by Abhisarga Group.',
  },
  {
    number: '02',
    title: 'Intellectual Property Rights',
    body: 'All architectural concepts, photography, renderings, spatial descriptions, trademarks, and editorial copy displayed across this platform remain the exclusive intellectual property of Abhisarga Group (An Ojas Venture) and may not be reproduced without written consent.',
  },
  {
    number: '03',
    title: 'Project Representations & Inquiries',
    body: 'Visual perspectives and development descriptions for ongoing landmarks—including Shloka, Pravah, The Hub, Bodhi, and Marquee Properties—represent architectural intent and are subject to definitive project contracts.',
  },
  {
    number: '04',
    title: 'Governing Governance & Contact',
    body: 'These terms are governed in accordance with applicable laws of India. Official notices and commercial inquiries should be addressed to contact@abhisarga.com.',
  },
];
