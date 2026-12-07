export interface NavItem {
  label: string;
  href: string;
}

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  category: GalleryCategory;
}

export interface TrainerSlot {
  id: string;
  discipline: string;
  roleTitle: string;
  statusNote: string;
  summary: string;
  focusAreas: string[];
  initials: string;
  avatarImage: string;
  avatarAlt: string;
  editableFields: {
    namePlaceholder: string;
    certificationPlaceholder: string;
  };
}

export interface MembershipTier {
  id: string;
  name: string;
  cadenceLabel: string;
  summary: string;
  inclusions: string[];
  featured?: boolean;
  ctaLabel: string;
}

export type GalleryCategory = 'all' | 'training' | 'studios' | 'recovery';

export interface GalleryItem {
  id: string;
  title: string;
  zone: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard';
  note: string;
}

export interface ReviewTheme {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export interface EditableReviewSlot {
  id: string;
  memberLabel: string;
  programLabel: string;
  placeholderNote: string;
}

/**
 * Central, easily editable business configuration for Flex Nation Club.
 * Verified details are sourced from flexnationclub.com and public Bengaluru listings.
 * Unverified individual details (e.g., individual trainer bios, exact fees, verbatim member quotes)
 * are clearly structured as editable slots rather than fabricated.
 */
export const CLUB_INFO = {
  brandName: 'FLEX NATION CLUB',
  shortName: 'Flex Nation',
  logoImage: '/src/assets/images/club/flex-nation-logo.png',
  websiteUrl: 'https://flexnationclub.com',
  locationShort: 'RT Nagar, Bengaluru',
  address: {
    line1: '3rd, 4th & 5th Floor, Lahari Arcade (Manyawar Building)',
    line2: '#169, RT Nagar Main Road, Opposite New Kadai Restaurant',
    line3: 'MLA Layout, Krishnappa Block, Ganganagar, Bengaluru, Karnataka 560032',
    fullText:
      '3rd, 4th & 5th Floor, Lahari Arcade, #169, RT Nagar Main Road, Opposite New Kadai Restaurant, MLA Layout, Krishnappa Block, Ganganagar, Bengaluru, Karnataka 560032',
  },
  contact: {
    primaryPhoneDisplay: '+91 91485 26555',
    primaryPhoneHref: 'tel:+919148526555',
    secondaryPhoneDisplay: '+91 91483 76555',
    secondaryPhoneHref: 'tel:+919148376555',
    // Configurable WhatsApp number in international format (digits only, no + or spaces)
    whatsappNumber: '919148526555',
    email: 'flexnationclub@gmail.com',
    emailHref: 'mailto:flexnationclub@gmail.com',
  },
  hours: [
    { days: 'Monday – Saturday', time: '05:30 AM – 10:00 PM' },
    { days: 'Sunday', time: '08:00 AM – 02:00 PM' },
  ],
  hoursFootnote: 'Sunday class and floor availability may vary by schedule.',
  social: {
    instagramHandle: '@flexnationclub',
    instagramUrl: 'https://www.instagram.com/flexnationclub',
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps?q=Flex+Nation+Club+RT+Nagar+Bengaluru&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Flex+Nation+Club+Lahari+Arcade+RT+Nagar+Main+Road+Bengaluru+560032',
    reviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Flex+Nation+Club+RT+Nagar+Bengaluru+reviews',
  },
  photographyNote:
    'Authentic on-site club photography imported directly from Flex Nation Club, Lahari Arcade, RT Nagar.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Memberships', href: '#memberships' },
  { label: 'Contact', href: '#contact' },
];

export const WELCOME_POPUP_CONTENT = {
  eyebrow: 'Welcome · Flex Nation Club',
  headline: "Hi, I'm Krishna.",
  message:
    'Welcome to the Flex Nation Club website. Click below to step inside and explore the club.',
  ctaLabel: 'Enter Site',
  avatarImage: '/src/assets/images/krishna_cartoon_avatar_1796670393427.jpg',
  avatarAlt: 'Stylized cartoon portrait of Krishna smiling warmly',
} as const;

export const HERO_CONTENT = {
  eyebrow: 'RT Nagar · Bengaluru · Multi-Floor Training Club',
  headline: 'BUILT FOR MORE.',
  subheadline: 'More strength. More discipline. More progress.',
  description:
    'A multi-floor performance and wellness destination at Lahari Arcade, uniting serious strength training, combat studios, recovery amenities, and evidence-based coaching under one roof.',
  primaryCta: 'Explore Memberships',
  secondaryCta: 'Get Started',
  image: '/src/assets/images/club/DSC_2859-scaled.webp',
  imageAlt:
    'Flex Nation Club strength and free-weight training floor with dumbbell racks, benches, barbells, and cardio deck in RT Nagar, Bengaluru',
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About Flex Nation Club',
  headline: 'Training built on structure, craft, and consistency.',
  lead: 'Flex Nation Club was created as a complete physical well-being destination in RT Nagar—designed for members who expect serious equipment, thoughtful space, and attentive coaching.',
  body: 'Spanning the 3rd, 4th, and 5th floors of Lahari Arcade, the club brings together dedicated weight-training floors, FreeMotion cardio decks, combat and CrossFit zones, and restorative amenities including steam and sauna, a juice bar, nutrition consultation, and co-working space.',
  pillars: [
    {
      index: '01',
      title: 'Evidence-Based Coaching',
      detail:
        'Certified personal trainers who structure customised fitness programs, nutrition consultations, and one-on-one coaching around individual goals.',
    },
    {
      index: '02',
      title: 'Three Floors of Purposeful Space',
      detail:
        'Separated zones for heavy strength, cardio conditioning, CrossFit and combat training, studio classes, and post-session recovery.',
    },
    {
      index: '03',
      title: 'Designed for Daily Discipline',
      detail:
        'Open from 5:30 AM six days a week, complete with timber locker rooms, showers, steam & sauna, parking, wheelchair access, and co-working space.',
    },
  ],
  image: '/src/assets/images/club/DSC_2867-scaled.webp',
  imageAlt:
    'Flex Nation Club multi-zone strength floor featuring plate-loaded machines, dumbbell racks, mirrored walls, and linear ceiling lighting',
} as const;

export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength',
    index: '01',
    title: 'Strength & Weight Training',
    subtitle: 'Free Weights · Jerai Racks · Plate-Loaded Machines',
    description:
      'An expansive, cleanly laid-out training floor equipped with commercial plate-loaded strength machines, full Jerai dumbbell racks, Olympic barbells, benches, and structured lifting zones.',
    highlights: [
      'Commercial Jerai dumbbells, barbells & benches',
      'Plate-loaded machines & dedicated lifting floor',
      'Spacious mirrored training zones across multiple floors',
    ],
    image: '/src/assets/images/club/DSC_2859-scaled.webp',
    imageAlt:
      'Flex Nation Club free-weight floor with benches, Jerai dumbbells, barbells, and mirrored perimeter',
    category: 'training',
  },
  {
    id: 'cardio-core',
    index: '02',
    title: 'Cardio & Core Conditioning',
    subtitle: 'FreeMotion Treadmills · Cross-Trainers · Air Bike',
    description:
      'Dedicated cardio decks outfitted with commercial FreeMotion treadmills, elliptical cross-trainers, air bikes, and core training layouts engineered for stamina and metabolic conditioning.',
    highlights: [
      'Commercial FreeMotion t8.7 treadmills & air bikes',
      'Dedicated elliptical cross-trainer & endurance zone',
      'Structured core training & warm-up layouts',
    ],
    image: '/src/assets/images/club/DSC_2838-scaled.webp',
    imageAlt:
      'Flex Nation Club cardio deck lined with FreeMotion treadmills, air bike, and dumbbell racks',
    category: 'training',
  },
  {
    id: 'studios-mma',
    index: '03',
    title: 'Combat, CrossFit & Studios',
    subtitle: 'MMA · Kickboxing · Muay Thai · CrossFit · TRX · Yoga',
    description:
      'A full combat and functional training floor featuring heavy Goodwin punching bags, Olympic bumper plates, kettlebells, agility hurdles, and classes spanning MMA, Muay Thai, Jiu Jitsu, CrossFit, TRX, Hatha & Power Yoga, and Zumba.',
    highlights: [
      'Heavy-bag boxing bay, MMA, Kickboxing, Muay Thai & Jiu Jitsu',
      'CrossFit, kettlebells, Olympic bumper plates, Hustle & TRX',
      'Hatha & Power Yoga, Bolly Aerobics, Zumba & Warrior Rhythm',
    ],
    image: '/src/assets/images/club/DSC_2824-scaled.webp',
    imageAlt:
      'Flex Nation Club combat and functional training studio with hanging Goodwin punching bags, kettlebells, agility hurdles, and bumper barbell',
    category: 'studios',
  },
  {
    id: 'recovery-amenities',
    index: '04',
    title: 'Lockers, Steam & Club Amenities',
    subtitle: 'Lockers & Showers · Steam & Sauna · Juice Bar · Co-Working',
    description:
      'Thoughtfully finished timber locker rooms and daily conveniences built for seamless transitions between training and work—complete with steam and sauna, an in-house juice bar, nutrition consultation, co-working spaces, and parking.',
    highlights: [
      'Numbered timber locker rooms, changing areas & showers',
      'Steam & sauna recovery, in-house juice bar & nutrition guidance',
      'Co-working spaces, dedicated parking & wheelchair accessibility',
    ],
    image: '/src/assets/images/club/DSC_2876-scaled.webp',
    imageAlt:
      'Flex Nation Club numbered timber locker suite and changing area at Lahari Arcade',
    category: 'recovery',
  },
];

/**
 * Flex Nation Club does not publicly publish individual trainer names and
 * certification numbers on its website directory. These cards represent the
 * club's verified coaching pillars with cleanly marked editable profile fields
 * so club leadership can insert verified names, credentials, and portraits.
 */
export const TRAINER_SLOTS: TrainerSlot[] = [
  {
    id: 'coach-strength',
    discipline: 'Strength & Hypertrophy',
    roleTitle: 'Head Strength & Conditioning Coach',
    statusNote: 'Verified Club Discipline · Profile Editable',
    summary:
      'Guides progressive barbell mechanics, load management, and structured strength cycles using evidence-based programming.',
    focusAreas: ['Barbell Mechanics', 'Strength Progression', 'Tailored Blueprints'],
    initials: 'SC',
    avatarImage: '/src/assets/images/coach_strength_cartoon_1796671223894.jpg',
    avatarAlt: 'Cartoon illustration of Flex Nation Club Head Strength and Conditioning Coach',
    editableFields: {
      namePlaceholder: 'Club Coach Profile — Name Configurable',
      certificationPlaceholder: 'Verified Certification & Experience',
    },
  },
  {
    id: 'coach-transformation',
    discipline: 'Personal Training',
    roleTitle: '1-on-1 Personal Training Specialist',
    statusNote: 'Verified Club Discipline · Profile Editable',
    summary:
      'Provides dedicated one-on-one coaching, body-composition planning, and accountability tailored to each member’s schedule.',
    focusAreas: ['1-on-1 Coaching', 'Body Transformation', 'Custom Fitness Plans'],
    initials: 'PT',
    avatarImage: '/src/assets/images/coach_pt_cartoon_1796671221439.jpg',
    avatarAlt: 'Cartoon illustration of Flex Nation Club Personal Training Specialist',
    editableFields: {
      namePlaceholder: 'Club Coach Profile — Name Configurable',
      certificationPlaceholder: 'Verified Certification & Experience',
    },
  },
  {
    id: 'coach-combat',
    discipline: 'Combat & Functional',
    roleTitle: 'MMA, TRX & Functional Coach',
    statusNote: 'Verified Club Discipline · Profile Editable',
    summary:
      'Leads high-output combat conditioning, TRX suspension training, and functional movement sessions designed for real-world athleticism.',
    focusAreas: ['MMA Conditioning', 'TRX Suspension', 'Warrior Rhythm'],
    initials: 'CF',
    avatarImage: '/src/assets/images/coach_combat_cartoon_1796671224294.jpg',
    avatarAlt: 'Cartoon illustration of Flex Nation Club MMA, TRX and Functional Coach',
    editableFields: {
      namePlaceholder: 'Club Coach Profile — Name Configurable',
      certificationPlaceholder: 'Verified Certification & Experience',
    },
  },
  {
    id: 'coach-mobility',
    discipline: 'Mind & Movement',
    roleTitle: 'Yoga, Mobility & Studio Instructor',
    statusNote: 'Verified Club Discipline · Profile Editable',
    summary:
      'Balances heavy training days with structured Yoga, mobility work, and studio conditioning to support longevity and holistic wellness.',
    focusAreas: ['Yoga Practice', 'Joint Mobility', 'Holistic Recovery'],
    initials: 'YM',
    avatarImage: '/src/assets/images/coach_yoga_cartoon_1796671224398.jpg',
    avatarAlt: 'Cartoon illustration of Flex Nation Club Yoga, Mobility and Studio Instructor',
    editableFields: {
      namePlaceholder: 'Club Coach Profile — Name Configurable',
      certificationPlaceholder: 'Verified Certification & Experience',
    },
  },
];

/**
 * Verified membership structures available at Flex Nation Club.
 * Pricing is intentionally enquiry-based to avoid publishing unverified rates.
 */
export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'monthly',
    name: 'Monthly Membership',
    cadenceLabel: 'Flexible Commitment · Rates on Enquiry',
    summary:
      'Ideal for members seeking full club access on a month-to-month schedule without a long-term lock-in.',
    inclusions: [
      'Full access to strength, cardio & core zones',
      'Locker rooms, showers & club amenities',
      'Orientation with floor coaching team',
      'Access Mon–Sat (5:30 AM – 10:00 PM) & Sun',
    ],
    ctaLabel: 'Enquire Monthly',
  },
  {
    id: 'annual',
    name: 'Annual Membership',
    cadenceLabel: 'Full-Year Commitment · Rates on Enquiry',
    summary:
      'Built for consistent year-round progression with complete access to Flex Nation Club’s training floors, studios, and recovery amenities.',
    inclusions: [
      'Unrestricted multi-floor club access',
      'Specialized classes (Yoga, Zumba, TRX, MMA)',
      'Sauna, co-working spaces & juice bar access',
      'Dedicated parking & club member support',
    ],
    featured: true,
    ctaLabel: 'Enquire Annual',
  },
  {
    id: 'family',
    name: 'Family Plan',
    cadenceLabel: 'Household Membership · Rates on Enquiry',
    summary:
      'Tailored club memberships structured for households training together under one unified wellness routine.',
    inclusions: [
      'Multi-member household structuring',
      'Access to gym floor & studio sessions',
      'Locker rooms, showers & lounge amenities',
      'Custom onboarding with club advisors',
    ],
    ctaLabel: 'Enquire Family',
  },
  {
    id: 'personal-training',
    name: 'Personal Training & Trial',
    cadenceLabel: 'Tailored Blueprint · Consultation Based',
    summary:
      'One-on-one coaching with certified trainers or a complimentary club visit to tour Lahari Arcade before you commit.',
    inclusions: [
      'Individual movement & goal consultation',
      'Custom evidence-based workout blueprint',
      'Dedicated 1-on-1 trainer accountability',
      'Book a guided tour or trial session',
    ],
    ctaLabel: 'Book Consultation',
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'training', label: 'Training Floor' },
  { id: 'studios', label: 'Studios & Combat' },
  { id: 'recovery', label: 'Recovery & Club' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-strength-floor',
    title: 'Main Free-Weight & Dumbbell Floor',
    zone: 'Strength Floor · Jerai Racks & Benches',
    category: 'training',
    image: '/src/assets/images/club/DSC_2859-scaled.webp',
    alt: 'Flex Nation Club free-weight floor with dumbbell racks, benches, and barbells',
    aspect: 'wide',
    note: 'Flex Nation Club · Lahari Arcade, RT Nagar',
  },
  {
    id: 'gal-combat',
    title: 'Boxing, MMA & CrossFit Studio',
    zone: 'Goodwin Heavy Bags · Kettlebells · Olympic Barbell',
    category: 'studios',
    image: '/src/assets/images/club/DSC_2824-scaled.webp',
    alt: 'Flex Nation Club combat studio with hanging heavy punching bags, kettlebells, agility hurdles, and Olympic bumper barbell',
    aspect: 'standard',
    note: 'Flex Nation Club · Lahari Arcade, RT Nagar',
  },
  {
    id: 'gal-cardio-treadmills',
    title: 'FreeMotion Treadmill & Air Bike Deck',
    zone: 'Cardio Conditioning · Endurance Zone',
    category: 'training',
    image: '/src/assets/images/club/DSC_2838-scaled.webp',
    alt: 'Row of commercial FreeMotion treadmills, air bike, and dumbbells at Flex Nation Club',
    aspect: 'standard',
    note: 'Flex Nation Club · Lahari Arcade, RT Nagar',
  },
  {
    id: 'gal-multi-floor',
    title: 'Plate-Loaded Strength & Floor Vista',
    zone: 'Multi-Floor Architecture · Strength Machines',
    category: 'training',
    image: '/src/assets/images/club/DSC_2867-scaled.webp',
    alt: 'Expansive multi-zone strength floor with plate-loaded machines and linear ceiling lights at Flex Nation Club',
    aspect: 'wide',
    note: 'Flex Nation Club · Lahari Arcade, RT Nagar',
  },
  {
    id: 'gal-ellipticals',
    title: 'Elliptical & Metabolic Conditioning Bay',
    zone: 'FreeMotion Cross-Trainers · Cable Zone',
    category: 'studios',
    image: '/src/assets/images/club/DSC_2845-scaled.webp',
    alt: 'Row of FreeMotion elliptical cross-trainers beside strength cable stations at Flex Nation Club',
    aspect: 'standard',
    note: 'Flex Nation Club · Lahari Arcade, RT Nagar',
  },
  {
    id: 'gal-lockers',
    title: 'Timber Locker & Changing Suite',
    zone: 'Member Amenities · Lockers & Showers',
    category: 'recovery',
    image: '/src/assets/images/club/DSC_2876-scaled.webp',
    alt: 'Full-height numbered timber locker suite and mirror inside Flex Nation Club',
    aspect: 'standard',
    note: 'Flex Nation Club · Lahari Arcade, RT Nagar',
  },
];

/**
 * Verified public review themes from Bengaluru fitness listings (~4.9/5 average rating).
 * We never fabricate individual customer names or quotes.
 */
export const VERIFIED_REVIEW_STANDING = {
  eyebrow: 'Member Reputation',
  headline: 'Recognised across Bengaluru for craft, hygiene, and coaching.',
  ratingDisplay: '4.9 / 5',
  ratingContext: 'Verified public listing consensus · RT Nagar, Bengaluru',
  integrityNote:
    'We do not publish fabricated quotes. Verified themes below summarize public member feedback, alongside ready-to-populate slots for approved member testimonials.',
  themes: [
    {
      id: 'theme-hygiene',
      index: '01',
      title: 'Clean & Hygienic Environment',
      summary:
        'Members consistently highlight the spotless maintenance across training floors, locker rooms, and shower facilities.',
    },
    {
      id: 'theme-equipment',
      index: '02',
      title: 'Modern High-End Equipment',
      summary:
        'Frequently praised for well-spaced strength machines, free weights, cardio stations, and specialized studio zones.',
    },
    {
      id: 'theme-coaching',
      index: '03',
      title: 'Attentive Certified Trainers',
      summary:
        'Reviewers emphasize approachable, knowledgeable coaches who deliver structured personal attention without overcrowding.',
    },
  ] satisfies ReviewTheme[],
  editableSlots: [
    {
      id: 'slot-1',
      memberLabel: 'Verified Member Testimonial Slot 01',
      programLabel: 'Strength & Personal Training',
      placeholderNote:
        'Reserved for a verified, member-approved review and full name from the Flex Nation Club community.',
    },
    {
      id: 'slot-2',
      memberLabel: 'Verified Member Testimonial Slot 02',
      programLabel: 'Studios, MMA & Wellness',
      placeholderNote:
        'Reserved for a verified, member-approved review and full name from the Flex Nation Club community.',
    },
  ] satisfies EditableReviewSlot[],
};
