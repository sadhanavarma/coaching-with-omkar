/**
 * COACHING WITH OMKAR — Core Domain Constants & Verified Trainer Defaults
 * Client results and testimonials are NEVER invented — they are strictly admin-managed via Firestore.
 */

export const FITNESS_GOALS = [
  'Sports Performance Training',
  'Speed & Sprint Training',
  'Strength & Conditioning',
  'Explosive Power & Plyometrics',
  'Muscle Building',
  'Fat Loss & General Fitness',
  'Full-Body Mobility & Flexibility',
  'Stretching & Cooldown Sessions',
  'Other',
];

export const PREFERRED_TRAINING_TIMES = [
  'Early Morning (5:30 AM – 8:00 AM)',
  'Mid Morning (8:00 AM – 11:00 AM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:30 PM – 7:30 PM)',
  'Late Evening (7:30 PM – 9:30 PM)',
  'Flexible / Discuss on Call',
];

export const ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'In Progress',
  'Converted',
  'Rejected',
];

export const ENQUIRY_STATUS_STYLES = {
  New: {
    bg: 'rgba(207, 165, 68, 0.16)',
    color: '#8C6514',
    border: 'rgba(207, 165, 68, 0.42)',
  },
  Contacted: {
    bg: '#EEF4FA',
    color: '#25638F',
    border: 'rgba(37, 99, 143, 0.28)',
  },
  'In Progress': {
    bg: '#FEF6E4',
    color: '#9C6B10',
    border: 'rgba(156, 107, 16, 0.3)',
  },
  Converted: {
    bg: '#EBF4EC',
    color: '#2F6B3B',
    border: 'rgba(47, 107, 59, 0.3)',
  },
  Rejected: {
    bg: '#FDEEEC',
    color: '#B5382A',
    border: 'rgba(181, 56, 42, 0.28)',
  },
};

/**
 * Default 8 Training Services (editable, toggleable, and seedable in Admin -> Services)
 */
export const DEFAULT_SERVICES = [
  {
    id: 'sports-performance-training',
    title: 'Sports Performance Training',
    shortDescription:
      'Structured athletic conditioning built to improve sport-specific agility, movement mechanics, stamina, and competitive resilience.',
    fullDescription:
      'Tailored one-to-one performance coaching for athletes across court, field, and track disciplines. Programming integrates multi-directional speed, core transfer, unilateral strength, and injury-prevention protocols at residential gyms or outdoor grounds in Mumbai.',
    imageUrl: '/images/service-sports.jpg',
    highlights: [
      'Sport-specific movement & agility drills',
      'Core power & kinetic-chain transfer',
      'Joint stability & injury resilience',
      'Pre-season & in-season conditioning',
    ],
    isActive: true,
    order: 1,
  },
  {
    id: 'speed-sprint-training',
    title: 'Speed & Sprint Training',
    shortDescription:
      'Targeted acceleration, top-end sprint mechanics, reaction speed, and running economy coaching on outdoor grounds and running tracks.',
    fullDescription:
      'Dedicated sprint mechanics and speed development sessions covering first-step explosiveness, stride frequency, posture alignment, and deceleration control on running tracks and open grounds around Bandra, Khar, Santacruz, and Pali Hill.',
    imageUrl: '/images/service-sports.jpg',
    highlights: [
      'Acceleration & start-mechanics coaching',
      'Top-speed posture & stride efficiency',
      'Change-of-direction & reaction drills',
      'Track & outdoor ground conditioning',
    ],
    isActive: true,
    order: 2,
  },
  {
    id: 'strength-conditioning',
    title: 'Strength & Conditioning',
    shortDescription:
      'Progressive resistance and metabolic conditioning programmes tailored to build functional strength, work capacity, and structural balance.',
    fullDescription:
      'Goal-focused one-to-one strength and conditioning delivered at your home or residential gym. Built around progressive overload, clean lifting biomechanics, and balanced cardiovascular conditioning.',
    imageUrl: '/images/service-strength.jpg',
    highlights: [
      'Structured progressive overload plan',
      'Biomechanics & lifting form correction',
      'Home & residential gym equipment adaptation',
      'Strength & conditioning tracking',
    ],
    isActive: true,
    order: 3,
  },
  {
    id: 'explosive-power-plyometrics',
    title: 'Explosive Power & Plyometrics',
    shortDescription:
      'High-output plyometric, jump, sprint-bound, and power-development training designed to sharpen vertical leap and fast-twitch force.',
    fullDescription:
      'Progressive plyometric and explosive power programming focused on rate of force development, elastic rebound, safe landing mechanics, and athletic pop for sports and high-performance fitness.',
    imageUrl: '/images/hero-poster.jpg',
    highlights: [
      'Plyometric jump & bound progressions',
      'Rate-of-force & fast-twitch development',
      'Safe landing & deceleration mechanics',
      'Power-to-weight athletic conditioning',
    ],
    isActive: true,
    order: 4,
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    shortDescription:
      'Targeted hypertrophy coaching combining controlled resistance training, mechanical tension, and structured recovery for lean muscle growth.',
    fullDescription:
      'Personalized hypertrophy programming tailored to your home setup or residential gym. Every session emphasizes controlled tempo, full range of motion, muscular symmetry, and steady strength progression.',
    imageUrl: '/images/service-strength.jpg',
    highlights: [
      'Hypertrophy-focused split & volume planning',
      'Tempo & mind-muscle execution coaching',
      'Balanced upper & lower body development',
      'Progress & strength milestone tracking',
    ],
    isActive: true,
    order: 5,
  },
  {
    id: 'fat-loss-general-fitness',
    title: 'Fat Loss & General Fitness',
    shortDescription:
      'Sustainable fat-loss and total-body fitness coaching pairing structured workouts with practical daily movement and stamina habits.',
    fullDescription:
      'Designed for individuals seeking sustainable fat loss, higher daily energy, core strength, and consistent accountability—without crash routines or crowded gym commutes.',
    imageUrl: '/images/service-weight.jpg',
    highlights: [
      'Sustainable fat-loss & conditioning circuits',
      'Core stability & cardiovascular stamina',
      'Beginner-friendly to advanced progressions',
      'Practical daily activity & habit accountability',
    ],
    isActive: true,
    order: 6,
  },
  {
    id: 'full-body-mobility-flexibility',
    title: 'Full-Body Mobility & Flexibility',
    shortDescription:
      'Guided joint mobility, active range-of-motion drills, and posture restoration to relieve stiffness and move pain-free.',
    fullDescription:
      'Structured full-body mobility programming targeting hips, thoracic spine, shoulders, and ankles. Ideal for athletes preventing injury and professionals reversing desk stiffness.',
    imageUrl: '/images/service-mobility.jpg',
    highlights: [
      'Hip, shoulder & spine mobility restoration',
      'Active flexibility & end-range control',
      'Desk-posture & stiffness relief',
      'Injury-safe movement preparation',
    ],
    isActive: true,
    order: 7,
  },
  {
    id: 'stretching-cooldown-sessions',
    title: 'Stretching & Cooldown Sessions',
    shortDescription:
      'Dedicated assisted stretching, breath-led recovery, and muscular decompression sessions to reduce soreness and restore readiness.',
    fullDescription:
      'Focused post-training or standalone recovery sessions combining guided static and PNF-style stretching, breathing regulation, and targeted tissue release to support faster recovery between sessions.',
    imageUrl: '/images/service-general.jpg',
    highlights: [
      'Guided full-body stretching sequences',
      'Post-workout muscular decompression',
      'Breathwork & nervous-system recovery',
      'Ideal complement to heavy training blocks',
    ],
    isActive: true,
    order: 8,
  },
];

export const DEFAULT_EXPERTISE_AREAS = [
  '4+ years of coaching experience',
  'Sprinting and speed development',
  'Strength and conditioning',
  'Explosive power and plyometric training',
  'Athletic performance development',
  'Muscle building and fat loss',
  'Mobility and flexibility training',
];

export const DEFAULT_TRAINING_LOCATIONS = [
  'Bandra',
  'Khar',
  'Santacruz',
  'Pali Hill',
  'Home Training',
  'Residential Gyms',
  'Outdoor Grounds and Running Tracks',
];

/**
 * Default Website Settings (editable in Admin -> Website Settings)
 */
export const DEFAULT_SITE_SETTINGS = {
  brandName: 'COACHING WITH OMKAR',
  trainerName: 'OMKAR LENGRE',
  trainerTitle: 'Sports Performance & Fitness Coach',
  heroHeading: 'Private One-to-One Personal & Sports Performance Coaching',
  heroTagline:
    'Structured 1-on-1 training in Mumbai — helping athletes and individuals become faster, stronger, fitter, and more explosive at home, residential gyms, and running tracks.',
  heroVideoUrl:
    'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-exercises-in-a-bright-room-42653-large.mp4',
  heroPosterUrl: '/images/hero-poster.jpg',
  trainerPhotoUrl: '/images/trainer-hero.jpeg',
  phone: '+91 9372201178',
  whatsappNumber: '919372201178',
  email: 'omlengre00@gmail.com',
  location: 'Mumbai, Maharashtra, India',
  serviceAreas: 'Bandra, Khar, Santacruz, Pali Hill',
  trainingLocations: DEFAULT_TRAINING_LOCATIONS,
  expertiseAreas: DEFAULT_EXPERTISE_AREAS,
  instagramHandle: '@coachingwithomkar',
  instagramUrl: 'https://www.instagram.com/coachingwithomkar/',
  youtubeUrl: '',
  workingHours: 'Mon – Sat: 5:30 AM – 9:30 PM',
  aboutIntro:
    'I am a Mumbai-based Sports Performance and Fitness Coach with over 4 years of practical coaching experience. I help athletes and individuals become faster, stronger, fitter and more explosive through structured training programmes.',
  experiencePlaceholder:
    '4+ years of practical coaching experience across Bandra, Khar, Santacruz, and Pali Hill — delivering structured programmes at homes, residential gyms, and outdoor running tracks.',
  qualificationsPlaceholder: '',
  trainingPhilosophy:
    'True athletic and physical progress is built on structured programming, clean biomechanics, and disciplined progression. Every session focuses on measurable speed, strength, mobility, and explosive output.',
  personalApproach:
    'Every client journey begins with an individual assessment of your movement, goals, and training environment — whether at home, in your residential gym, or on an outdoor running track.',
};
