export type PortfolioCategory =
  | 'All'
  | 'Social Media'
  | 'Graphic Design'
  | 'Branding'
  | 'Advertising'
  | 'Photography'
  | 'Storytelling'
  | 'Video Editing';

export interface BrandInfo {
  name: string;
  monogram: string;
  title: string;
  tagline: string;
  secondaryTagline: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  /** Confirm whether this phone number is active on WhatsApp before enabling publicly */
  whatsappNumber: string;
  whatsappConfirmedNote: string;
  instagramHandle: string;
  instagramUrl: string;
  portraitImage: string;
  portraitIsPreview: boolean;
  /** Replace with an MP4 URL or local /public/videos/showreel.mp4 once uploaded */
  showreelVideoUrl: string;
  /** Optional official Instagram reel embed URL for the showreel */
  showreelInstagramEmbedUrl: string;
  heroRoles: string[];
  heroDescription: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: PortfolioCategory;
  iconKey:
    | 'palette'
    | 'share'
    | 'sparkles'
    | 'film'
    | 'motion'
    | 'camera'
    | 'story';
  summary: string;
  deliverables: string[];
  accentHex: string;
}

export interface BrandCaseStudyData {
  brief: string;
  inspiration: string;
  logoExploration: string[];
  colorSwatches: { name: string; hex: string; role: string }[];
  typography: { name: string; usage: string; sample: string }[];
  logoVariants: { label: string; style: 'color' | 'bw' | 'grayscale' }[];
  merchandiseItems: string[];
}

export interface PackagingCaseStudyData {
  brandLogoNote: string;
  labelConcept: string;
  packagingStrategy: string;
  finalPresentation: string;
  highlights: { title: string; detail: string }[];
}

export interface StoryboardScene {
  sceneNumber: string;
  title: string;
  visualNote: string;
  narrativeBeat: string;
  brandIntegration: string;
  durationHint: string;
  toneHex: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  secondaryCategories?: Exclude<PortfolioCategory, 'All'>[];
  sourceGroup: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'tall';
  isFeaturedWide?: boolean;
  isConceptProject?: boolean;
  description: string;
  tools: string[];
  /** Real supplied image URL or generated preview path */
  imageUrl?: string;
  /** True when the current artwork is a preview composition ready to be swapped with Riya's original file */
  isPreviewAsset: boolean;
  /** Short replacement guidance shown discreetly inside the detail modal */
  assetReplaceHint: string;
  /** Bespoke editorial artwork preset rendered when imageUrl is not supplied */
  artworkPreset:
    | 'shivaji'
    | 'ambedkar'
    | 'maharashtra'
    | 'farewell'
    | 'holi'
    | 'mahavir'
    | 'ramnavami'
    | 'felicitation'
    | 'golden-glamour'
    | 'lumiere'
    | 'sandisk-creative'
    | 'sandisk-campaign'
    | 'dabur-honey'
    | 'ivory-house'
    | 'colour-comp'
    | 'fashion-shop'
    | 'silent-fury'
    | 'jewellery'
    | 'rayban'
    | 'scholars-point'
    | 'farmhouse'
    | 'photo-exhibition'
    | 'self-actualization'
    | 'organ-donation'
    | 'health-awareness'
    | 'screen-break'
    | 'photo-fashion'
    | 'photo-model'
    | 'photo-perfume'
    | 'photo-food'
    | 'photo-product'
    | 'photo-fanta'
    | 'photo-brownie'
    | 'jbl-storyboard';
  palette: [string, string, string];
  brandCaseStudy?: BrandCaseStudyData;
  packagingCaseStudy?: PackagingCaseStudyData;
  storyboardScenes?: StoryboardScene[];
  isPhotographyLightboxItem?: boolean;
}

export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  /** Replace with an MP4 file URL once exported */
  videoUrl: string;
  /** Replace with an official Instagram reel URL (e.g., https://www.instagram.com/reel/CODE/) */
  instagramUrl: string;
  /** Replace with an exported vertical 9:16 thumbnail path */
  thumbnailUrl?: string;
  palette: [string, string, string];
  isConfigured: boolean;
  description: string;
}

export interface ToolkitSoftware {
  name: string;
  abbr: string;
  discipline: string;
  accentHex: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  iconKey: 'search' | 'lightbulb' | 'pen' | 'sliders' | 'send';
}

export interface StrengthItem {
  title: string;
  description: string;
  iconKey: 'spark' | 'target' | 'layers' | 'clock';
}

// ============================================================================
// CENTRALIZED BRAND IDENTITY & CONTACT CONFIGURATION
// Update image paths, video URLs, and links here without touching components.
// ============================================================================
export const brandInfo: BrandInfo = {
  name: 'Riya Meshram',
  monogram: 'RM',
  title: 'Creative Designer & Visual Storyteller',
  tagline: 'Turning Ideas Into Visual Stories.',
  secondaryTagline: 'Designing Visuals. Creating Impact.',
  location: 'Nagpur, Maharashtra, India',
  email: 'riyameshram342002@gmail.com',
  phoneDisplay: '7666631658',
  phoneHref: '+917666631658',
  whatsappNumber: '917666631658',
  whatsappConfirmedNote: 'Opens WhatsApp using +91 7666631658',
  instagramHandle: '@ar_production203',
  instagramUrl: 'https://www.instagram.com/ar_production203/',
  // Riya's original untouched portrait photo
  portraitImage: '/assets/aistudio/IMG_9653_6bbe907c.jpg',
  portraitIsPreview: false,
  // Supply your real showreel MP4 URL (e.g. '/videos/showreel.mp4') or Instagram embed URL below
  showreelVideoUrl: '',
  showreelInstagramEmbedUrl: '',
  heroRoles: [
    'Graphic Designer',
    'Visual Storyteller',
    'Video Editor',
    'Content Creator',
    'Photographer',
    'Brand Designer',
  ],
  heroDescription:
    'I transform creative ideas into compelling visual experiences through graphic design, photography, video editing, branding and social media content.',
};

export const aboutInfo = {
  heading: 'Meet the Creative Mind',
  subheading: 'About Riya Meshram',
  paragraphs: [
    'I am a creative visual designer with a passion for storytelling, branding and digital content creation. I specialize in graphic design, social media creatives, photography, video editing and motion graphics.',
    'My approach combines creativity, aesthetics and strategic thinking to produce visuals that communicate effectively and connect with audiences.',
    'From designing promotional posters and advertisements to developing brand identities and visual campaigns, I focus on creating meaningful, engaging and memorable experiences.',
    'I believe great design is not just about appearance, but also about communication and purpose.',
  ],
  rolesList: [
    'Graphic Designer',
    'Social Media Content Creator',
    'Video Editor',
    'Motion Graphics Designer',
    'Visual Storyteller',
    'Photographer',
    'Brand Identity Designer',
    'Advertisement Designer',
  ],
  strengths: [
    {
      title: 'Creative Thinking',
      description: 'Original visual concepts shaped around message clarity and brand voice.',
    },
    {
      title: 'Detail-Oriented Design',
      description: 'Balanced grids, disciplined typography, colour harmony and clean finishes.',
    },
    {
      title: 'On-Time Delivery',
      description: 'Structured workflow designed to meet launch timelines reliably.',
    },
  ],
};

export const services: ServiceItem[] = [
  {
    id: 'graphic-design',
    index: '01',
    title: 'Graphic Design',
    category: 'Graphic Design',
    iconKey: 'palette',
    summary:
      'High-impact visual compositions crafted for print campaigns, events and digital communication.',
    deliverables: [
      'Posters',
      'Banners',
      'Certificates',
      'Promotional creatives',
      'Digital advertisements',
    ],
    accentHex: '#8B5CF6',
  },
  {
    id: 'social-media-design',
    index: '02',
    title: 'Social Media Design',
    category: 'Social Media',
    iconKey: 'share',
    summary:
      'Scroll-stopping feeds, cultural festival creatives and cohesive social campaign visuals.',
    deliverables: [
      'Instagram posts',
      'Stories',
      'Reels covers',
      'Festival creatives',
      'Promotional campaigns',
    ],
    accentHex: '#D946EF',
  },
  {
    id: 'brand-identity',
    index: '03',
    title: 'Brand Identity',
    category: 'Branding',
    iconKey: 'sparkles',
    summary:
      'Distinctive visual identities, packaging redesigns and logo systems built for recognition.',
    deliverables: [
      'Logo design',
      'Brand redesign',
      'Packaging design',
      'Label design',
      'Corporate identity',
    ],
    accentHex: '#3B82F6',
  },
  {
    id: 'video-editing',
    index: '04',
    title: 'Video Editing',
    category: 'Video Editing',
    iconKey: 'film',
    summary:
      'Rhythmic cuts, colour grading and cinematic pacing tailored for reels and brand stories.',
    deliverables: [
      'Instagram reels',
      'Promotional videos',
      'Cinematic edits',
      'Advertisement videos',
      'Short-form content',
    ],
    accentHex: '#A78BFA',
  },
  {
    id: 'motion-graphics',
    index: '05',
    title: 'Motion Graphics',
    category: 'Video Editing',
    iconKey: 'motion',
    summary:
      'Purposeful animated typography, logo reveals and visual effects that hold viewer attention.',
    deliverables: [
      'Animated typography',
      'Logo animation',
      'Motion advertisements',
      'Creative visual effects',
    ],
    accentHex: '#E879F9',
  },
  {
    id: 'photography',
    index: '06',
    title: 'Photography',
    category: 'Photography',
    iconKey: 'camera',
    summary:
      'Editorial framing, studio lighting and crisp visual direction for people, products and food.',
    deliverables: [
      'Portrait photography',
      'Model shoots',
      'Product photography',
      'Food photography',
      'Commercial photography',
    ],
    accentHex: '#60A5FA',
  },
  {
    id: 'visual-storytelling',
    index: '07',
    title: 'Visual Storytelling',
    category: 'Storytelling',
    iconKey: 'story',
    summary:
      'Narrative-driven advertising concepts and cinematic storyboards connecting brands to audiences.',
    deliverables: [
      'Advertising concepts',
      'Storyboarding',
      'Campaign concepts',
      'Creative brand storytelling',
    ],
    accentHex: '#C084FC',
  },
];

export const portfolioCategories: PortfolioCategory[] = [
  'All',
  'Social Media',
  'Graphic Design',
  'Branding',
  'Advertising',
  'Photography',
  'Storytelling',
  'Video Editing',
];

// ============================================================================
// SELECTED PORTFOLIO PROJECTS
// Every project from the portfolio brief is indexed below.
// To swap in original exported images from your portfolio PDF, set `imageUrl`
// to your file path (e.g. '/images/portfolio/page4-shivaji.jpg') and set
// `isPreviewAsset: false`.
// ============================================================================
export const portfolioProjects: ProjectItem[] = [
  // ---- FLAGSHIP CASE STUDIES ----
  {
    id: 'ivory-house-cafe-branding',
    title: 'Ivory House Cafe',
    category: 'Branding',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Corporate Design',
    aspect: 'landscape',
    isFeaturedWide: true,
    isConceptProject: true,
    description:
      'Complete corporate visual identity for Ivory House Cafe rooted in rich chocolate brown and warm amber tones. Designed to translate the calm warmth of handcrafted coffee into every touchpoint from logo lockups to merchandise.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    imageUrl: '/src/assets/images/ivory_house_branding_1797744257721.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Ivory House Cafe branding deck export (portfolio page 7).',
    artworkPreset: 'ivory-house',
    palette: ['#3B2314', '#C6862D', '#F5E9D8'],
    brandCaseStudy: {
      brief:
        'Develop a refined, approachable cafe identity that pairs artisanal warmth with clean modern structure across signage, menus, packaging and takeaway merchandise.',
      inspiration:
        'Roasted espresso textures, toasted amber glassware, matte paper stocks and quiet editorial cafe interiors.',
      logoExploration: [
        'Monoline architectural wordmark paired with a warm coffee-leaf emblem',
        'Geometric stacked monogram built for round cup sleeves and wax seals',
        'Full primary lockup balanced for storefront fascias and print menus',
      ],
      colorSwatches: [
        { name: 'Chocolate Brown', hex: '#3B2314', role: 'Primary brand anchor & typography' },
        { name: 'Roasted Espresso', hex: '#23140B', role: 'Deep backgrounds & packaging base' },
        { name: 'Warm Amber', hex: '#C6862D', role: 'Signature accent & highlight foil' },
        { name: 'Soft Ivory', hex: '#F5E9D8', role: 'Clean paper & light contrast surface' },
      ],
      typography: [
        { name: 'Display Serif', usage: 'Brand wordmark & menu chapter titles', sample: 'Ivory House' },
        { name: 'Humanist Sans', usage: 'Menu descriptions, labels & digital posts', sample: 'Single Origin Roast · Crafted Daily' },
      ],
      logoVariants: [
        { label: 'Primary Color Logo', style: 'color' },
        { label: 'Black & White Logo', style: 'bw' },
        { label: 'Grayscale Logo', style: 'grayscale' },
      ],
      merchandiseItems: [
        'Takeaway Coffee Cups & Sleeves',
        'Embossed Kraft Bean Boxes',
        'Minimalist Printed Menu Cards',
        'Barista Apron & Tote Branding',
      ],
    },
  },
  {
    id: 'dabur-honey-redesign',
    title: 'Dabur Honey Packaging Redesign',
    category: 'Branding',
    secondaryCategories: ['Advertising', 'Graphic Design'],
    sourceGroup: 'Brand Redesign',
    aspect: 'landscape',
    isConceptProject: true,
    description:
      'A conceptual packaging and label redesign exploring a cleaner shelf presence for Dabur Honey. Reimagines the logo framing, label hierarchy, and glass presentation with glowing amber warmth and contemporary clarity.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    imageUrl: '/src/assets/images/dabur_honey_redesign_1797744258382.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Dabur Honey packaging redesign board (portfolio page 6).',
    artworkPreset: 'dabur-honey',
    palette: ['#D97706', '#451A03', '#FBBF24'],
    packagingCaseStudy: {
      brandLogoNote:
        'Refined wordmark framing that preserves immediate brand familiarity while clearing visual clutter on the front label.',
      labelConcept:
        'Structured typographic hierarchy emphasizing purity, weight and origin notes against warm amber translucency.',
      packagingStrategy:
        'Sleek wraparound label engineered for both wide cylindrical jars and retail shelf legibility from a distance.',
      finalPresentation:
        'Studio product render concept balancing golden backlight illumination with deep charcoal contrast for campaign visuals.',
      highlights: [
        { title: 'Brand Logo', detail: 'Cleaned emblem lockup balanced for embossed caps and front labels.' },
        { title: 'Product Label', detail: 'Focused grid hierarchy separating product title, variant, and purity details.' },
        { title: 'Packaging Design', detail: 'Warm matte finish contrasting against the natural translucent amber glass.' },
        { title: 'Final Presentation', detail: 'High-contrast commercial showcase framed for print and digital launch ads.' },
      ],
    },
  },
  {
    id: 'lumiere-perfume-ad',
    title: 'Lumiere Luxury Perfume',
    category: 'Advertising',
    secondaryCategories: ['Photography', 'Graphic Design'],
    sourceGroup: 'Magazine & Advertisement Design',
    aspect: 'portrait',
    isConceptProject: true,
    description:
      'Editorial fragrance advertisement crafted with chiaroscuro lighting, smoked glass reflections and refined luxury composition for magazine print and digital placement.',
    tools: ['Adobe Photoshop', 'Photography'],
    imageUrl: '/src/assets/images/lumiere_perfume_ad_1797744258614.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Lumiere perfume advertisement design (portfolio page 5).',
    artworkPreset: 'lumiere',
    palette: ['#1E1B4B', '#B45309', '#F59E0B'],
  },
  {
    id: 'golden-glamour-magazine',
    title: 'Golden Glamour Beauty Magazine',
    category: 'Graphic Design',
    secondaryCategories: ['Advertising', 'Photography'],
    sourceGroup: 'Magazine & Advertisement Design',
    aspect: 'portrait',
    isConceptProject: true,
    description:
      'High-fashion beauty magazine cover and editorial spread pairing sculptural golden portraiture with balanced masthead typography and refined cover lines.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    imageUrl: '/src/assets/images/editorial_fashion_magazine_1797744259141.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Golden Glamour magazine cover export (portfolio page 5).',
    artworkPreset: 'golden-glamour',
    palette: ['#0F0A14', '#D4AF37', '#FDE68A'],
  },
  {
    id: 'jbl-creative-storyboard',
    title: 'JBL Advertisement Storyboard',
    category: 'Storytelling',
    secondaryCategories: ['Video Editing', 'Advertising'],
    sourceGroup: 'Content Storytelling',
    aspect: 'landscape',
    isFeaturedWide: true,
    isConceptProject: true,
    description:
      'A five-scene creative advertisement storyboard concept exploring sound, urban movement and product integration for JBL. Presented as an original visual storytelling concept.',
    tools: ['Storyboarding', 'Adobe Photoshop', 'Adobe Premiere Pro'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with JBL storyboard frames export (portfolio page 11).',
    artworkPreset: 'jbl-storyboard',
    palette: ['#1F1F2E', '#F97316', '#FFFFFF'],
    storyboardScenes: [
      {
        sceneNumber: '01',
        title: 'Story Concept — Silent Commute',
        visualNote: 'Wide dusk shot of a crowded urban street with muted ambient tones.',
        narrativeBeat: 'Introduce visual monotony and city noise before audio enters.',
        brandIntegration: 'Subtle orange accent cue appears in the frame.',
        durationHint: 'Scene 1',
        toneHex: '#1E293B',
      },
      {
        sceneNumber: '02',
        title: 'Scene Development — The First Beat',
        visualNote: 'Close-up on headphones / speaker power button engaging with warm pulse light.',
        narrativeBeat: 'A single tactile click shifts the atmosphere from flat to kinetic.',
        brandIntegration: 'Hero silhouette of the JBL audio hardware in sharp focus.',
        durationHint: 'Scene 2',
        toneHex: '#3B0764',
      },
      {
        sceneNumber: '03',
        title: 'Visual Narrative — Colour Awakens',
        visualNote: 'Dynamic tracking shot as lighting, reflections and motion come alive with rhythm.',
        narrativeBeat: 'Music transforms ordinary surroundings into an immersive visual story.',
        brandIntegration: 'Consistent rhythmic pacing echoes signature punchy sound.',
        durationHint: 'Scene 3',
        toneHex: '#7C2D12',
      },
      {
        sceneNumber: '04',
        title: 'Brand Integration — Shared Energy',
        visualNote: 'Medium group frame celebrating candid movement and vivid contrast.',
        narrativeBeat: 'Connect the product naturally to social expression and joy.',
        brandIntegration: 'Clear product placement held within active lifestyle composition.',
        durationHint: 'Scene 4',
        toneHex: '#1D4ED8',
      },
      {
        sceneNumber: '05',
        title: 'Final Advertisement Concept — Lockup',
        visualNote: 'Minimalist dark backdrop with crisp product packshot and bold end-frame line.',
        narrativeBeat: 'Leave a lasting visual signature anchored in clean brand recall.',
        brandIntegration: 'Final concept frame (self-initiated creative study, not commissioned).',
        durationHint: 'Scene 5',
        toneHex: '#C2410C',
      },
    ],
  },
  {
    id: 'photo-food-combo',
    title: 'Food & Beverage Photography',
    category: 'Photography',
    secondaryCategories: ['Advertising'],
    sourceGroup: 'Photography',
    aspect: 'landscape',
    isPhotographyLightboxItem: true,
    description:
      'Moody commercial studio photography highlighting rich chocolate brownie textures beside chilled effervescent citrus beverage reflections on dark slate.',
    tools: ['Photography', 'Adobe Photoshop'],
    imageUrl: '/src/assets/images/food_brownie_fanta_1797744258357.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original food photography shoot (portfolio page 10).',
    artworkPreset: 'photo-food',
    palette: ['#291810', '#F97316', '#FDE047'],
  },

  // ---- CATEGORY 1: SOCIAL MEDIA DESIGNS (Page 4) ----
  {
    id: 'sm-shivaji-jayanti',
    title: 'Chhatrapati Shivaji Maharaj Jayanti',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'square',
    description:
      'Tribute social media creative honoring Chhatrapati Shivaji Maharaj Jayanti with regal saffron accents, dramatic lighting and bold ceremonial typography.',
    tools: ['Adobe Photoshop', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Jayanti creative (portfolio page 4).',
    artworkPreset: 'shivaji',
    palette: ['#2B0F08', '#EA580C', '#FBBF24'],
  },
  {
    id: 'sm-ambedkar-jayanti',
    title: 'Dr. Babasaheb Ambedkar Jayanti',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'square',
    description:
      'Commemorative social media design paying tribute to Dr. Babasaheb Ambedkar with dignified royal blue tones, balanced portrait framing and crisp typographic order.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Ambedkar Jayanti post (portfolio page 4).',
    artworkPreset: 'ambedkar',
    palette: ['#0B1739', '#2563EB', '#E2E8F0'],
  },
  {
    id: 'sm-maharashtra-day',
    title: 'Maharashtra Day',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'square',
    description:
      'Cultural celebration creative for Maharashtra Day blending proud regional color accents with crisp editorial headline composition.',
    tools: ['Adobe Photoshop', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Maharashtra Day creative (portfolio page 4).',
    artworkPreset: 'maharashtra',
    palette: ['#1E120A', '#F97316', '#38BDF8'],
  },
  {
    id: 'sm-farewell',
    title: 'Farewell Celebration',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'portrait',
    description:
      'Warm celebratory event invitation and social post crafted for a Farewell Celebration using soft twilight bokeh and refined display lettering.',
    tools: ['Adobe Photoshop', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Farewell Celebration creative (portfolio page 4).',
    artworkPreset: 'farewell',
    palette: ['#1B102E', '#D946EF', '#FDE68A'],
  },
  {
    id: 'sm-holi',
    title: 'Holi Festival',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'square',
    description:
      'Vibrant festival creative capturing the joyous energy of Holi through expressive pigment color harmony layered over a clean social layout.',
    tools: ['Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Holi festival post (portfolio page 4).',
    artworkPreset: 'holi',
    palette: ['#160824', '#EC4899', '#22D3EE'],
  },
  {
    id: 'sm-mahavir-jayanti',
    title: 'Mahavir Jayanti',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'square',
    description:
      'Serene festive post designed for Mahavir Jayanti featuring calm gold accents, lotus geometry and balanced devotional typography.',
    tools: ['Adobe Illustrator', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Mahavir Jayanti post (portfolio page 4).',
    artworkPreset: 'mahavir',
    palette: ['#1F170A', '#D97706', '#FEF3C7'],
  },
  {
    id: 'sm-ram-navami',
    title: 'Ram Navami',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'square',
    description:
      'Warm festive social media graphic celebrating Ram Navami with illuminated golden halos, heritage motif lines and classic serif balance.',
    tools: ['Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Ram Navami post (portfolio page 4).',
    artworkPreset: 'ramnavami',
    palette: ['#2A1006', '#F59E0B', '#FED7AA'],
  },
  {
    id: 'sm-student-felicitation',
    title: 'Student Felicitation Program',
    category: 'Social Media',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Social Media Designs',
    aspect: 'landscape',
    description:
      'Institutional event announcement and felicitation creative organized for immediate readability of date, venue and recognition details.',
    tools: ['Adobe Illustrator', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Student Felicitation banner (portfolio page 4).',
    artworkPreset: 'felicitation',
    palette: ['#0E172A', '#3B82F6', '#FBBF24'],
  },

  // ---- CATEGORY 2: MAGAZINE & ADVERTISEMENT DESIGN (Page 5 extras) ----
  {
    id: 'ad-sandisk-creative',
    title: 'SanDisk Creative Advertisement',
    category: 'Advertising',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Magazine & Advertisement Design',
    aspect: 'landscape',
    isConceptProject: true,
    description:
      'Dynamic product advertisement concept for SanDisk focusing on speed, memory capacity and bold red-on-obsidian visual drama.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with SanDisk creative ad (portfolio page 5).',
    artworkPreset: 'sandisk-creative',
    palette: ['#0B0B14', '#EF4444', '#F8FAFC'],
  },
  {
    id: 'ad-sandisk-campaign',
    title: 'SanDisk Product Campaign',
    category: 'Advertising',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Magazine & Advertisement Design',
    aspect: 'portrait',
    isConceptProject: true,
    description:
      'Campaign series layout pairing clean technical product framing with high-energy motion trails suited for print and digital banners.',
    tools: ['Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with SanDisk product campaign board (portfolio page 5).',
    artworkPreset: 'sandisk-campaign',
    palette: ['#111827', '#DC2626', '#3B82F6'],
  },

  // ---- CATEGORY 5: CREATIVE ADVERTISEMENTS (Page 8) ----
  {
    id: 'ad-colour-composition',
    title: 'Colour Creative Composition',
    category: 'Advertising',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Creative Advertisements',
    aspect: 'square',
    description:
      'Expressive visual study balancing layered chromatic geometry, contrast ratios and sculptural visual rhythm.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Colour creative composition (portfolio page 8).',
    artworkPreset: 'colour-comp',
    palette: ['#120B2A', '#8B5CF6', '#EC4899'],
  },
  {
    id: 'ad-fashion-shopping',
    title: 'Fashion Shopping Advertisement',
    category: 'Advertising',
    secondaryCategories: ['Social Media', 'Graphic Design'],
    sourceGroup: 'Creative Advertisements',
    aspect: 'portrait',
    description:
      'Editorial retail campaign graphic engineered for seasonal fashion promotion with bold headline cadence and striking visual framing.',
    tools: ['Adobe Photoshop', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Fashion shopping advertisement (portfolio page 8).',
    artworkPreset: 'fashion-shop',
    palette: ['#1A0B24', '#D946EF', '#F8FAFC'],
  },
  {
    id: 'ad-silent-fury',
    title: 'Silent Fury Poster',
    category: 'Advertising',
    secondaryCategories: ['Graphic Design', 'Storytelling'],
    sourceGroup: 'Creative Advertisements',
    aspect: 'portrait',
    description:
      'Cinematic atmospheric poster design built on stark contrast, dramatic negative space and tension-filled typography.',
    tools: ['Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Silent Fury poster (portfolio page 8).',
    artworkPreset: 'silent-fury',
    palette: ['#07070B', '#991B1B', '#94A3B8'],
  },
  {
    id: 'ad-jewellery-creative',
    title: 'Jewellery Creative',
    category: 'Advertising',
    secondaryCategories: ['Graphic Design', 'Photography'],
    sourceGroup: 'Creative Advertisements',
    aspect: 'square',
    description:
      'Luxury jewellery promotional visual pairing deep velvet shadows with refined specular gold highlights and delicate serif text.',
    tools: ['Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Jewellery creative (portfolio page 8).',
    artworkPreset: 'jewellery',
    palette: ['#140C10', '#D4AF37', '#FDE68A'],
  },
  {
    id: 'ad-rayban-billboard',
    title: 'Ray-Ban Billboard Advertisement',
    category: 'Advertising',
    secondaryCategories: ['Graphic Design'],
    sourceGroup: 'Creative Advertisements',
    aspect: 'landscape',
    isConceptProject: true,
    description:
      'Large-format outdoor billboard layout concept for Ray-Ban optimized for rapid roadside readability, iconic contrast and minimal copy.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Ray-Ban billboard design (portfolio page 8).',
    artworkPreset: 'rayban',
    palette: ['#0F0F12', '#E11D48', '#FFFFFF'],
  },

  // ---- CATEGORY 6: POSTERS & CAMPAIGNS (Page 9) ----
  {
    id: 'poster-scholars-point',
    title: "Scholar's Point Admission Campaign",
    category: 'Graphic Design',
    secondaryCategories: ['Social Media', 'Advertising'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'portrait',
    description:
      'Structured academic admission campaign poster prioritizing clear program highlights, contact details and approachable visual credibility.',
    tools: ['Adobe Illustrator', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: "Replace with Scholar's Point admission poster (portfolio page 9).",
    artworkPreset: 'scholars-point',
    palette: ['#0F172A', '#3B82F6', '#FACC15'],
  },
  {
    id: 'poster-farmhouse',
    title: 'Farmhouse Promotional Advertisement',
    category: 'Graphic Design',
    secondaryCategories: ['Advertising', 'Social Media'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'landscape',
    description:
      'Inviting weekend retreat and farmhouse promotional visual balancing lush earthy aesthetics with clear booking information.',
    tools: ['Adobe Photoshop', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Farmhouse promotional ad (portfolio page 9).',
    artworkPreset: 'farmhouse',
    palette: ['#0C1A12', '#10B981', '#FDE68A'],
  },
  {
    id: 'poster-photo-exhibition',
    title: 'Photography Exhibition Poster',
    category: 'Graphic Design',
    secondaryCategories: ['Photography'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'portrait',
    description:
      'Gallery-inspired exhibition poster crafted with Swiss grid discipline, viewfinder geometry and crisp exhibition details.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Photography exhibition poster (portfolio page 9).',
    artworkPreset: 'photo-exhibition',
    palette: ['#09090F', '#E2E8F0', '#8B5CF6'],
  },
  {
    id: 'poster-self-actualization',
    title: 'Self-Actualization Poster',
    category: 'Graphic Design',
    secondaryCategories: ['Storytelling'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'portrait',
    description:
      'Conceptual typographic poster exploring personal growth and clarity through ascending geometric layers and calm ambient gradients.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Self-actualization poster (portfolio page 9).',
    artworkPreset: 'self-actualization',
    palette: ['#0D0B26', '#8B5CF6', '#38BDF8'],
  },
  {
    id: 'poster-organ-donation',
    title: 'Organ Donation Awareness Poster',
    category: 'Graphic Design',
    secondaryCategories: ['Social Media', 'Storytelling'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'portrait',
    description:
      'Human-centered public awareness poster emphasizing compassion and the lasting gift of life through restrained symbolism and empathetic copy.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Organ donation awareness poster (portfolio page 9).',
    artworkPreset: 'organ-donation',
    palette: ['#0E1420', '#F43F5E', '#E2E8F0'],
  },
  {
    id: 'poster-health-awareness',
    title: 'Health Awareness Creative',
    category: 'Graphic Design',
    secondaryCategories: ['Social Media'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'square',
    description:
      'Clean wellness and public health graphic designed to make preventive awareness guidance approachable, legible and shareable.',
    tools: ['Adobe Illustrator', 'Canva'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Health awareness creative (portfolio page 9).',
    artworkPreset: 'health-awareness',
    palette: ['#081A1E', '#14B8A6', '#CCFBF1'],
  },
  {
    id: 'poster-screen-break',
    title: 'Screen Break Awareness Campaign',
    category: 'Graphic Design',
    secondaryCategories: ['Social Media', 'Storytelling'],
    sourceGroup: 'Posters & Campaigns',
    aspect: 'square',
    description:
      'Thoughtful digital wellbeing campaign encouraging intentional pauses away from screens with minimal, breathable visual composition.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with Screen break awareness poster (portfolio page 9).',
    artworkPreset: 'screen-break',
    palette: ['#0A1026', '#60A5FA', '#A78BFA'],
  },

  // ---- CATEGORY 7: PHOTOGRAPHY (Page 10) ----
  {
    id: 'photo-fashion-portrait',
    title: 'Fashion Portrait Photography',
    category: 'Photography',
    sourceGroup: 'Photography',
    aspect: 'portrait',
    isPhotographyLightboxItem: true,
    description:
      'Studio fashion portraiture focused on directional rim lighting, poise and clean editorial framing.',
    tools: ['Photography', 'Adobe Photoshop'],
    imageUrl: '/src/assets/images/editorial_fashion_magazine_1797744259141.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original fashion portrait shot (portfolio page 10).',
    artworkPreset: 'photo-fashion',
    palette: ['#0D0B14', '#D4AF37', '#F8FAFC'],
  },
  {
    id: 'photo-model-shoot',
    title: 'Model Photography',
    category: 'Photography',
    sourceGroup: 'Photography',
    aspect: 'portrait',
    isPhotographyLightboxItem: true,
    description:
      'Atmospheric portrait session studying shadow depth, expression and understated styling in low-key studio lighting.',
    tools: ['Photography', 'Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original model shoot photo (portfolio page 10).',
    artworkPreset: 'photo-model',
    palette: ['#0F0A1E', '#8B5CF6', '#E2E8F0'],
  },
  {
    id: 'photo-luxury-perfume',
    title: 'Luxury Perfume Photography',
    category: 'Photography',
    sourceGroup: 'Photography',
    aspect: 'portrait',
    isPhotographyLightboxItem: true,
    description:
      'Controlled glass reflections and warm caustic backlighting capturing the sculptural presence of fine fragrance packaging.',
    tools: ['Photography', 'Adobe Photoshop'],
    imageUrl: '/src/assets/images/lumiere_perfume_ad_1797744258614.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original perfume product photo (portfolio page 10).',
    artworkPreset: 'photo-perfume',
    palette: ['#131024', '#F59E0B', '#D97706'],
  },
  {
    id: 'photo-product-showcase',
    title: 'Product Photography',
    category: 'Photography',
    sourceGroup: 'Photography',
    aspect: 'landscape',
    isPhotographyLightboxItem: true,
    description:
      'Commercial tabletop lighting balancing texture fidelity, specular edge control and clean negative space for brand usage.',
    tools: ['Photography', 'Adobe Photoshop'],
    imageUrl: '/src/assets/images/dabur_honey_redesign_1797744258382.jpg',
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original product photography (portfolio page 10).',
    artworkPreset: 'photo-product',
    palette: ['#171310', '#D97706', '#FCD34D'],
  },
  {
    id: 'photo-fanta-beverage',
    title: 'Fanta Beverage Photography',
    category: 'Photography',
    sourceGroup: 'Photography',
    aspect: 'square',
    isPhotographyLightboxItem: true,
    description:
      'Crisp chilled beverage study highlighting citrus glow, sparkling carbonation and high-contrast condensation.',
    tools: ['Photography', 'Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original Fanta beverage photo (portfolio page 10).',
    artworkPreset: 'photo-fanta',
    palette: ['#1C0F06', '#F97316', '#FDE047'],
  },
  {
    id: 'photo-chocolate-brownie',
    title: 'Chocolate Brownie Photography',
    category: 'Photography',
    sourceGroup: 'Photography',
    aspect: 'square',
    isPhotographyLightboxItem: true,
    description:
      'Rich gourmet food styling celebrating dark cocoa crumbs, glossy ganache texture and moody side-lit warmth.',
    tools: ['Photography', 'Adobe Photoshop'],
    isPreviewAsset: true,
    assetReplaceHint: 'Replace with original chocolate brownie photo (portfolio page 10).',
    artworkPreset: 'photo-brownie',
    palette: ['#1C100B', '#92400E', '#FDE68A'],
  },
];

// ============================================================================
// INSTAGRAM REELS & VIDEO SHOWREEL
// No posts, URLs or engagement stats are fabricated.
// Add real `videoUrl` (MP4), `instagramUrl` (https://www.instagram.com/reel/...)
// and `thumbnailUrl` values below whenever your reel files are ready.
// ============================================================================
export const reelsData: ReelItem[] = [
  {
    id: 'reel-slot-01',
    title: 'Brand Identity Reveal',
    subtitle: 'Motion & Logo Animation Slot',
    category: 'Motion Graphics',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
    thumbnailUrl: '/src/assets/images/ivory_house_branding_1797744257721.jpg',
    palette: ['#1A1026', '#8B5CF6', '#C6862D'],
    isConfigured: false,
    description:
      'Add your exported brand reveal MP4 or official Instagram Reel link in src/data/portfolioData.ts to enable inline playback.',
  },
  {
    id: 'reel-slot-02',
    title: 'Commercial Fragrance Cut',
    subtitle: 'Cinematic Edit Slot',
    category: 'Video Editing',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
    thumbnailUrl: '/src/assets/images/lumiere_perfume_ad_1797744258614.jpg',
    palette: ['#100B24', '#3B82F6', '#F59E0B'],
    isConfigured: false,
    description:
      'Add your exported commercial edit MP4 or official Instagram Reel link in src/data/portfolioData.ts to play it here.',
  },
  {
    id: 'reel-slot-03',
    title: 'Editorial Fashion Reel',
    subtitle: 'Portrait & Styling Reel Slot',
    category: 'Photography & Film',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
    thumbnailUrl: '/src/assets/images/editorial_fashion_magazine_1797744259141.jpg',
    palette: ['#160B1E', '#D946EF', '#D4AF37'],
    isConfigured: false,
    description:
      'Add your exported fashion reel MP4 or official Instagram Reel link in src/data/portfolioData.ts.',
  },
  {
    id: 'reel-slot-04',
    title: 'Food & Product Motion',
    subtitle: 'Short-Form Promo Slot',
    category: 'Social Media Reels',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
    thumbnailUrl: '/src/assets/images/food_brownie_fanta_1797744258357.jpg',
    palette: ['#1A0E0A', '#F97316', '#8B5CF6'],
    isConfigured: false,
    description:
      'Add your exported food or product promo MP4 or official Instagram Reel link in src/data/portfolioData.ts.',
  },
];

export const toolkitSoftware: ToolkitSoftware[] = [
  {
    name: 'Adobe Photoshop',
    abbr: 'Ps',
    discipline: 'Compositing · Retouching · Posters',
    accentHex: '#31A8FF',
    description: 'Photo manipulation, editorial retouching, campaign visuals and social media creatives.',
  },
  {
    name: 'Adobe Illustrator',
    abbr: 'Ai',
    discipline: 'Vector · Branding · Packaging',
    accentHex: '#FF9A00',
    description: 'Precision logos, scalable brand identities, custom iconography and print-ready labels.',
  },
  {
    name: 'Canva',
    abbr: 'Cv',
    discipline: 'Rapid Campaigns · Social Templates',
    accentHex: '#00C4CC',
    description: 'Agile social calendars, presentation decks and collaborative brand kits.',
  },
  {
    name: 'Adobe After Effects',
    abbr: 'Ae',
    discipline: 'Motion Graphics · VFX',
    accentHex: '#9999FF',
    description: 'Animated typography, logo stingers, visual effects and dynamic motion advertisements.',
  },
  {
    name: 'Adobe Premiere Pro',
    abbr: 'Pr',
    discipline: 'Video Editing · Storytelling',
    accentHex: '#EA77FF',
    description: 'Cinematic reels, promotional edits, narrative pacing and audio-visual sync.',
  },
  {
    name: 'Photography',
    abbr: 'Ph',
    discipline: 'Portrait · Product · Food',
    accentHex: '#8B5CF6',
    description: 'Framing, studio lighting, art direction and commercial visual capture.',
  },
];

export const creativeSkills: string[] = [
  'Visual storytelling',
  'Typography',
  'Colour theory',
  'Graphic composition',
  'Branding',
  'Social media design',
  'Video editing',
  'Motion graphics',
  'Photography',
  'Creative advertising',
];

export const designProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Research',
    summary: 'Understanding client requirements and target audiences.',
    iconKey: 'search',
  },
  {
    step: '02',
    title: 'Idea',
    summary: 'Brainstorming and concept development.',
    iconKey: 'lightbulb',
  },
  {
    step: '03',
    title: 'Design',
    summary: 'Creating concepts and bringing ideas to life.',
    iconKey: 'pen',
  },
  {
    step: '04',
    title: 'Refine',
    summary: 'Making revisions and improving the design.',
    iconKey: 'sliders',
  },
  {
    step: '05',
    title: 'Deliver',
    summary: 'Delivering the final design according to client expectations.',
    iconKey: 'send',
  },
];

export const whyWorkWithMe: StrengthItem[] = [
  {
    title: 'Creative Thinking',
    description:
      'Every brief starts with thoughtful concept exploration so your visuals stand apart rather than blend into templates.',
    iconKey: 'spark',
  },
  {
    title: 'Audience-Focused Design',
    description:
      'Visual decisions are guided by what communicates clearly to your viewers across social feeds, print and campaigns.',
    iconKey: 'target',
  },
  {
    title: 'Attention to Detail',
    description:
      'Clean alignment, deliberate typography, cohesive colour harmony and sharp finishing elevate the final impression.',
    iconKey: 'layers',
  },
  {
    title: 'Reliable Delivery',
    description:
      'Clear communication, structured milestones and dependable turnaround keep every project moving smoothly to launch.',
    iconKey: 'clock',
  },
];

export const enquiryServices: string[] = [
  'Graphic Design',
  'Social Media Design',
  'Branding',
  'Video Editing',
  'Photography',
  'Motion Graphics',
  'Advertisement Design',
  'Other',
];
