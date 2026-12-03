export type AppRoute =
  | { name: 'home'; path: '/' }
  | { name: 'construction'; path: '/construction' }
  | { name: 'development'; path: '/development' }
  | { name: 'marquee'; path: '/marquee' }
  | { name: 'architecture'; path: '/architecture' }
  | { name: 'design'; path: '/design' }
  | { name: 'management'; path: '/management' }
  | { name: 'projects'; path: '/projects' }
  | { name: 'project-detail'; path: `/projects/${string}`; slug: string }
  | { name: 'privacy'; path: '/privacy' }
  | { name: 'terms'; path: '/terms' };

export interface RouteSeoMeta {
  title: string;
  description: string;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  interest: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email', string>>;
}

export function normalizePathname(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/';
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1).toLowerCase();
  }
  return clean.toLowerCase();
}

export function parseAppRoute(pathname: string): AppRoute {
  const normalized = normalizePathname(pathname);

  switch (normalized) {
    case '/':
      return { name: 'home', path: '/' };
    case '/construction':
      return { name: 'construction', path: '/construction' };
    case '/development':
      return { name: 'development', path: '/development' };
    case '/marquee':
      return { name: 'marquee', path: '/marquee' };
    case '/architecture':
      return { name: 'architecture', path: '/architecture' };
    case '/design':
      return { name: 'design', path: '/design' };
    case '/management':
      return { name: 'management', path: '/management' };
    case '/projects':
      return { name: 'projects', path: '/projects' };
    case '/privacy':
      return { name: 'privacy', path: '/privacy' };
    case '/terms':
      return { name: 'terms', path: '/terms' };
    default: {
      if (normalized.startsWith('/projects/')) {
        const slug = normalized.slice('/projects/'.length).trim();
        if (slug && !slug.includes('/')) {
          return { name: 'project-detail', path: `/projects/${slug}`, slug };
        }
      }
      return { name: 'home', path: '/' };
    }
  }
}

const SEO_MAP: Record<AppRoute['name'], RouteSeoMeta> = {
  home: {
    title: 'ABHISARGA — Architecture, Construction & Ultra-Luxury Real Estate',
    description:
      'Built on excellence. Explore Abhisarga Construction, Development, Marquee Properties, Architecture, Design, and Property Management across global capitals.',
  },
  construction: {
    title: 'Construction | ABHISARGA — Evolved Landmarks',
    description:
      'Masterpieces in steel and concrete: explore completed landmark Shloka in Banjara Hills and ongoing residential icon Pravah in Jubilee Hills, Hyderabad.',
  },
  development: {
    title: 'Development | ABHISARGA — The Hub Commercial Landmark',
    description:
      'Shaping future skylines in Madhapur, Hyderabad. Discover The Hub Grade-A commercial development surrounded by global technology leaders.',
  },
  marquee: {
    title: 'Marquee Properties | ABHISARGA — By Invitation Only',
    description:
      'Exclusive concept developments across London, Paris, Los Angeles, Hyderabad, Delhi, and Gurgaon, starting at 100M USD.',
  },
  architecture: {
    title: 'Architecture | ABHISARGA — From Concept to Delivery',
    description:
      'Creative and technical personnel breathing life into landmarks through ideation, sustainability, digital design, and master planning.',
  },
  design: {
    title: 'Design | ABHISARGA — Architecture & Interior Design Studio',
    description:
      'Abhisarga Designs integrates creativity, passion, research and expertise to design a complete ecosystem of bespoke architecture and timeless interiors.',
  },
  management: {
    title: 'Property Management | ABHISARGA — ASC Specialised Stewardship',
    description:
      'ASC offers premier property management across luxury hospitality, coveted retail, marquee residential, and prime commercial assets.',
  },
  projects: {
    title: 'Portfolio | ABHISARGA — Landmark Projects Archive',
    description:
      'Browse Abhisarga architectural, construction, commercial development, and marquee estates across Hyderabad, Delhi NCR, Mumbai, and London.',
  },
  'project-detail': {
    title: 'Project Monograph | ABHISARGA',
    description:
      'Detailed architectural concept, location, connectivity, amenities, and visual perspective from Abhisarga Group.',
  },
  privacy: {
    title: 'Privacy Policy | ABHISARGA Group',
    description:
      'Client confidentiality and data protection policy for Abhisarga Group (An Ojas Venture).',
  },
  terms: {
    title: 'Terms of Use | ABHISARGA Group',
    description:
      'Terms of website use, project accuracy, and intellectual property notice for Abhisarga Group.',
  },
};

export function getRouteSeo(route: AppRoute, projectTitle?: string): RouteSeoMeta {
  if (route.name === 'project-detail' && projectTitle) {
    return {
      title: `${projectTitle} | ABHISARGA — Architectural Monograph`,
      description: `Explore ${projectTitle} by Abhisarga Group: location narrative, neighbourhood advantages, amenities, and architectural photography.`,
    };
  }
  return SEO_MAP[route.name];
}

export function validateInquirySubmission(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<'name' | 'email', string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
