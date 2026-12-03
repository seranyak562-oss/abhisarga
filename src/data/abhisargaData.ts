export interface GalleryProject {
  id: string;
  index: string;
  category: string;
  title: string;
  location: string;
  year: string;
  area: string;
  image: string;
  alt: string;
  summary: string;
  highlights: string[];
  materials: string[];
}

export interface ExpertiseDiscipline {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  image: string | null;
  alt: string;
  deliverables: string[];
}

export interface StudioDivision {
  id: string;
  section: 'SECTIONS' | 'EXPERTISE' | 'LEGAL';
  label: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface StudioCity {
  city: string;
  country: string;
  timeZone: string;
  role: string;
  coordinates: string;
  address: string;
  phone?: string;
}

export const HERO_DATA = {
  brand: 'ABHISARGA',
  kicker: 'Sophisticated · Contemporary · Timeless',
  headline: 'DESIGN',
  quote: '"Thoughtfully-designed, powerful interiors change lives."',
  statementPrimary: 'INTEGRATES CREATIVITY, PASSION & EXPERTISE',
  statementSecondary: 'WE STRIVE FOR PERFECTION IN EVERY DETAIL',
  image: '/src/assets/images/hero_abhisarga_living_1796274084585.jpg',
  alt: 'Sunlit luxury contemporary living room designed by Abhisarga',
  locationCaption: 'GURUGRAM · GLOBAL CAPITALS',
};

export const PHILOSOPHY_DATA = {
  kicker: 'The Philosophy',
  headline: 'Integrates creativity, passion & expertise',
  paragraphs: [
    'Abhisarga Designs integrates creativity, passion, research and expertise to design a complete ecosystem of all that is fine and grand. We are a unique expression of individualism; not boxed in any one definition of style, not compartmentalised into seasonal trends.',
    'We are committed to achieving design solutions that enrich and empower individuals, teams, and communities through never losing focus of the human experience of space.',
  ],
  image: '/src/assets/images/philosophy_lounge_1796274084147.jpg',
  alt: 'Serene modern architectural lounge illustrating Abhisarga design philosophy',
};

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'modern-living',
    index: '01',
    category: 'Residence',
    title: 'Modern Living',
    location: 'Golf Course Road, Gurugram',
    year: '2025',
    area: '8,400 sq.ft.',
    image: '/src/assets/images/gallery_modern_living_1796274083918.jpg',
    alt: 'Modern Living penthouse residence with monolithic travertine fireplace',
    summary:
      'An expansive sky residence anchored by a double-height monolithic travertine hearth, smoked walnut millwork, and panoramic twilight glazing crafted for calm everyday permanence.',
    highlights: [
      'Book-matched Roman travertine hearth wall with recessed perimeter cove illumination',
      'Bespoke smoked walnut architectural cabinetry and concealed acoustic paneling',
      'Low-profile bouclé seating arranged to frame unobstructed horizon views',
    ],
    materials: ['Roman Travertine', 'Smoked Walnut', 'Ivory Bouclé', 'Brushed Bronze'],
  },
  {
    id: 'open-spaces',
    index: '02',
    category: 'Architecture',
    title: 'Open Spaces',
    location: 'DLF Phase 5, Gurugram',
    year: '2025',
    area: '14,200 sq.ft.',
    image: '/src/assets/images/gallery_open_spaces_1796274085215.jpg',
    alt: 'Open Spaces cantilevered residential pavilion overlooking reflecting pool',
    summary:
      'A cantilevered private pavilion where board-formed concrete planes and warm cedar soffits dissolve the boundary between interior galleries, limestone terraces, and tranquil water courts.',
    highlights: [
      'Column-free corner glazing opening 270 degrees onto the central reflecting basin',
      'Hand-selected Kota and warm limestone paving flowing seamlessly indoors to out',
      'Passive solar overhangs calibrated for golden-hour daylight modulation',
    ],
    materials: ['Board-Formed Concrete', 'Burmese Teak', 'Honed Limestone', 'Low-Iron Glass'],
  },
  {
    id: 'luxe-details',
    index: '03',
    category: 'Interior',
    title: 'Luxe Details',
    location: 'Lutyens, New Delhi',
    year: '2024',
    area: '6,800 sq.ft.',
    image: '/src/assets/images/gallery_luxe_details_1796274085497.jpg',
    alt: 'Luxe Details interior study in Calacatta marble, fluted oak, and bronze',
    summary:
      'An intimate material study celebrating tactile precision—where book-matched Calacatta slabs meet vertical fluted oak, patinated bronze pulls, and hand-carved Spanish alabaster.',
    highlights: [
      'Custom CNC-fluted smoked oak architectural partitions with curved radii',
      'Hand-patinated solid bronze door hardware and transitional reveal trim',
      'Warm alabaster pendant luminaires tuned to 2700K evening warmth',
    ],
    materials: ['Calacatta Marble', 'Fluted Smoked Oak', 'Aged Bronze', 'Spanish Alabaster'],
  },
  {
    id: 'artistic-touch',
    index: '04',
    category: 'Decor',
    title: 'Artistic Touch',
    location: 'Malabar Hill, Mumbai',
    year: '2024',
    area: '5,600 sq.ft.',
    image: '/src/assets/images/gallery_artistic_touch_1796274088753.jpg',
    alt: 'Artistic Touch dining gallery with monumental monochrome canvas and travertine table',
    summary:
      'A gallery-grade dining sanctuary composed around a commissioned monochrome impasto canvas, monolithic travertine banquet table, and museum-caliber framing.',
    highlights: [
      'Museum-grade glare-free track optics tuned for textured impasto artwork',
      'Single-slab hand-chiseled travertine dining table with blackened bronze centerpiece',
      'Quiet courtyard lightwell bringing living greenery into the formal dining axis',
    ],
    materials: ['Chiseled Travertine', 'Blackened Bronze', 'Raw Linen', 'Handcrafted Ceramics'],
  },
];

export const EXPERTISE_DISCIPLINES: ExpertiseDiscipline[] = [
  {
    id: 'interiors',
    index: '01',
    name: 'Interiors',
    tagline: 'Spatial Architecture & Material Curation',
    description:
      'Comprehensive interior architecture from spatial choreography and volume sculpting to bespoke millwork, stone masonry, and acoustic comfort.',
    image: '/src/assets/images/hero_abhisarga_living_1796274084585.jpg',
    alt: 'Bespoke contemporary living room interiors',
    deliverables: ['Spatial Programming', 'Architectural Millwork', 'Stone & Surface Specification'],
  },
  {
    id: 'lifestyle',
    index: '02',
    name: 'Lifestyle',
    tagline: 'Environments Shaped Around Human Ritual',
    description:
      'Holistic residential and hospitality environments designed to support effortless daily living, entertaining, wellness, and enduring emotional resonance.',
    image: '/src/assets/images/gallery_open_spaces_1796274085215.jpg',
    alt: 'Indoor-outdoor lifestyle pavilion and reflecting pool',
    deliverables: ['Hospitality Experience', 'Indoor-Outdoor Flow', 'Private Sanctuary Planning'],
  },
  {
    id: 'lighting',
    index: '03',
    name: 'Lighting',
    tagline: 'Layered Architectural & Ambient Illumination',
    description:
      'Precision architectural lighting scenes that sculpt surfaces, highlight fine art, and transition smoothly from crisp daylight to intimate evening warmth.',
    image: '/src/assets/images/gallery_luxe_details_1796274085497.jpg',
    alt: 'Alabaster luminaire and warm architectural lighting detail',
    deliverables: ['Circadian Scene Design', 'Cove & Grazing Integration', 'Bespoke Luminaires'],
  },
  {
    id: 'art',
    index: '04',
    name: 'Art',
    tagline: 'Curated Commissions & Spatial Placement',
    description:
      'Curatorial advisory connecting contemporary artists, sculptural commissions, and architectural proportions so every piece commands its visual axis.',
    image: '/src/assets/images/gallery_artistic_touch_1796274088753.jpg',
    alt: 'Monumental contemporary canvas in travertine dining gallery',
    deliverables: ['Commission Advisory', 'Gallery Wall Framing', 'Sculptural Anchors'],
  },
  {
    id: 'furniture',
    index: '05',
    name: 'Furniture',
    tagline: 'Custom Silhouettes & Artisanal Joinery',
    description:
      'Bespoke furniture pieces conceived in-house—balancing solid hardwoods, saddle leathers, and natural stone with timeless ergonomic proportion.',
    image: '/src/assets/images/philosophy_lounge_1796274084147.jpg',
    alt: 'Custom modular seating, oak table, and cognac leather ottomans',
    deliverables: ['Bespoke Casegoods', 'Signature Seating', 'Global Atelier Sourcing'],
  },
  {
    id: 'furnishings',
    index: '06',
    name: 'Furnishings',
    tagline: 'Tactile Textiles, Drapery & Soft Layers',
    description:
      'Curated bouclé, Belgian linen, cashmere throws, and hand-knotted wool-silk carpets that bring acoustic softness and warmth to architectural stone.',
    image: '/src/assets/images/gallery_modern_living_1796274083918.jpg',
    alt: 'Curated bouclé upholstery and hand-knotted area rug',
    deliverables: ['Hand-Knotted Rugs', 'Automated Drapery', 'Custom Upholstery'],
  },
  {
    id: 'living-accessories',
    index: '07',
    name: 'Living Accessories',
    tagline: 'Intentional Objects & Finishing Composure',
    description:
      'The final curatorial layer of handcrafted vessels, architectural monographs, brass hardware, and botanical styling that breathes life into every room.',
    image: null,
    alt: 'Architectural curation of handcrafted ceramic vessels and bronze objects',
    deliverables: ['Tabletop Curation', 'Artisanal Ceramics', 'Final Styling & Handover'],
  },
];

export const GLOBAL_FOOTPRINT: string[] = [
  'Gurugram',
  'New Delhi',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Goa',
  'Dubai',
  'Abu Dhabi',
  'London',
  'Milan',
  'Singapore',
  'Zurich',
];

export const STUDIO_LOCATIONS: StudioCity[] = [
  {
    city: 'GURUGRAM',
    country: 'India · Global HQ',
    timeZone: 'Asia/Kolkata',
    role: 'An Ojas Venture',
    coordinates: '28.4357° N, 77.0992° E',
    address: 'One Horizon Center, Golf Course Road, DLF Phase 5, Sector 43, Gurugram, Haryana 122002, India',
    phone: 'contact@abhisarga.com',
  },
  {
    city: 'NEW DELHI',
    country: 'India',
    timeZone: 'Asia/Kolkata',
    role: 'Private Commissions',
    coordinates: '28.6139° N, 77.2090° E',
    address: 'Lutyens & South Delhi Design Advisory',
  },
  {
    city: 'MUMBAI',
    country: 'India',
    timeZone: 'Asia/Kolkata',
    role: 'Coastal Residences',
    coordinates: '19.0760° N, 72.8777° E',
    address: 'Worli & Malabar Hill Studio Desk',
  },
  {
    city: 'DUBAI',
    country: 'UAE',
    timeZone: 'Asia/Dubai',
    role: 'Representative',
    coordinates: '25.2048° N, 55.2708° E',
    address: 'DIFC & Emirates Hills Advisory',
  },
  {
    city: 'LONDON',
    country: 'United Kingdom',
    timeZone: 'Europe/London',
    role: 'Representative',
    coordinates: '51.5072° N, 0.1276° W',
    address: 'Mayfair & Knightsbridge Liaison',
  },
];

export const STUDIO_DIVISIONS: StudioDivision[] = [
  {
    id: 'construction',
    section: 'SECTIONS',
    label: 'Construction',
    title: 'Abhisarga Construction',
    subtitle: 'Precision Execution & Structural Delivery',
    description:
      'End-to-end civil and structural execution delivering ultra-luxury residences and commercial landmarks with uncompromising engineering tolerances.',
    details: ['Turnkey Structural Engineering', 'High-Precision MEP Integration', 'On-Site Quality Assurance'],
  },
  {
    id: 'development',
    section: 'SECTIONS',
    label: 'Development',
    title: 'Abhisarga Development',
    subtitle: 'Ultra-Premium Real Estate Landmarks',
    description:
      'Conceiving and developing landmark estates and boutique hospitality destinations defined by architectural longevity and enduring asset value.',
    details: ['Site Feasibility & Masterplanning', 'Bespoke Estate Development', 'Capital Advisory'],
  },
  {
    id: 'marquee',
    section: 'SECTIONS',
    label: 'Marquee Properties',
    title: 'Marquee Properties',
    subtitle: 'Rare Architectural Addresses',
    description:
      'A curated portfolio of signature residences and trophy estates across India and international capitals, crafted beyond conventional benchmarks.',
    details: ['Private Penthouse Collections', 'Heritage Estate Restorations', 'Resort Villas'],
  },
  {
    id: 'architecture',
    section: 'EXPERTISE',
    label: 'Architecture',
    title: 'Abhisarga Architecture',
    subtitle: 'Form, Daylight & Structural Poise',
    description:
      'Bespoke architectural design rooted in site climate, natural daylighting, and timeless spatial clarity.',
    details: ['Concept & Schematic Architecture', 'Facade & Envelope Engineering', 'Landscape Integration'],
  },
  {
    id: 'management',
    section: 'EXPERTISE',
    label: 'Management',
    title: 'Abhisarga Management',
    subtitle: 'Seamless Project Stewardship',
    description:
      'Dedicated project management overseeing procurement, international artisan coordination, cost governance, and timely handover.',
    details: ['Global Procurement & Logistics', 'Artisan & Vendor Stewardship', 'Schedule & Budget Control'],
  },
  {
    id: 'privacy',
    section: 'LEGAL',
    label: 'Privacy',
    title: 'Privacy Notice',
    subtitle: 'Abhisarga Group · An Ojas Venture',
    description:
      'Client confidentiality and discretion are foundational to our private residential and commercial commissions. Inquiry details submitted on this site are used solely to respond to your consultation request.',
    details: ['Strict Client NDA Compliance', 'Zero Third-Party Data Sharing', 'Contact: contact@abhisarga.com'],
  },
  {
    id: 'terms',
    section: 'LEGAL',
    label: 'Terms',
    title: 'Terms & Intellectual Property',
    subtitle: '© 2024 Abhisarga Group · Beyond Benchmarks',
    description:
      'All architectural concepts, interior compositions, photography, and written materials presented on this platform belong to Abhisarga Group (An Ojas Venture).',
    details: ['All Rights Reserved Worldwide', 'Commission Terms Governed by Contract', 'Press Inquiries: contact@abhisarga.com'],
  },
];
