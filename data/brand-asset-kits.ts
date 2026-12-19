export type KitCategory =
  | 'Solar & Energy'
  | 'Pest Control & Fumigation'
  | 'Home Services & Maintenance'
  | 'Retail & Consumer'
  | 'Food, Hospitality & Lifestyle'
  | 'Professional & Business Services';

export type KitAssetType =
  | 'Single Post'
  | 'Carousel'
  | 'Coordinated Campaign'
  | 'Series';

export type KitPreviewImage = {
  src: string;
  alt: string;
  label: string;
};

export type KitAssetItem = {
  id: string;
  assetNumber: string;
  title: string;
  type: KitAssetType;
  objective: string;
  creativeThinking: string;
  deliverables: string;
  format: string;
  dimensions: string;
  seasonal?: boolean;
  seasonalNote?: string;
  previewImages: KitPreviewImage[];
};

export type KitBenefit = {
  title: string;
  description: string;
};

export type KitFaq = {
  question: string;
  answer: string;
};

export type BrandAssetKit = {
  slug: string;
  name: string;
  brandName: string;
  category: KitCategory;
  industry: string;
  shortDescription: string;
  longDescription: string;
  priceDisplay: string;
  originalPriceDisplay?: string;
  offerBadge?: string;
  offerNote?: string;
  /**
   * TODO (Owner): Paste your live Selar checkout URL when product setup is complete
   * e.g. 'https://selar.com/your-product-slug'
   */
  selarUrl: string;
  heroImage: string;
  heroAlt: string;
  previewGallery: KitPreviewImage[];
  conceptCount: number;
  totalFilesCount: number;
  keyFormatsSummary: string;
  hasCarouselsAndSeries: boolean;
  relatedCaseStudySlug?: string;
  assets: KitAssetItem[];
  benefits: KitBenefit[];
  includedFiles: string[];
  creativeOverview: string;
  licenceSummary: string;
  deliverySummary: string;
  editableSourceNote: string;
  faqs: KitFaq[];
  status: 'draft' | 'published';
  featured: boolean;
};

export const kitCategories: readonly KitCategory[] = [
  'Solar & Energy',
  'Pest Control & Fumigation',
  'Home Services & Maintenance',
  'Retail & Consumer',
  'Food, Hospitality & Lifestyle',
  'Professional & Business Services',
];

export const brandAssetKits: BrandAssetKit[] = [
  {
    slug: 'cellowatt-marketing-asset-kit',
    name: 'Cellowatt Marketing Asset Kit',
    brandName: 'Cellowatt Solar Solutions',
    category: 'Solar & Energy',
    industry: 'Solar & Clean Energy',
    shortDescription:
      'A coordinated collection of 9 visual concepts (28 publish-ready graphics) built around consultation-first solar communication, education, and brand presence.',
    longDescription:
      'Designed specifically around Cellowatt Solar Solutions’ visual identity and consultation-led positioning, this kit brings together educational buying guides, service showcases, process breakdowns, weekly brand touchpoints, and New Year 2027 greetings into one organised communication library.',
    priceDisplay: '₦60,000',
    originalPriceDisplay: '₦100,000',
    offerBadge: 'End-of-Year Client Appreciation Offer',
    offerNote:
      'Discounted from ₦100,000 to ₦60,000 as an end-of-year appreciation offer for Cellowatt ahead of the new year.',
    selarUrl: '', // TODO: Paste live Selar product checkout URL for Cellowatt Marketing Asset Kit
    heroImage: '/brand-asset-kits/cellowatt/CELLOWATT_HERO_COMPOSITE_PREVIEW.jpg',
    heroAlt:
      'Composed preview of three Cellowatt Marketing Asset Kit graphics including Solar Buying Guide, Different Energy Needs, and Complete Solar Consultation',
    previewGallery: [
      {
        src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-01_PREVIEW.jpg',
        alt: 'Cellowatt Solar Buying Guide — Before You Go Solar carousel cover',
        label: 'Solar Buying Guide (Carousel Cover)',
      },
      {
        src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET04_DIFFERENT-ENERGY-NEEDS_POST-01_PREVIEW.jpg',
        alt: 'Cellowatt One Brand, Different Energy Needs campaign graphic',
        label: 'Residential & Commercial Positioning',
      },
      {
        src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET07_CONSULTATION-PROCESS_SLIDE-01_PREVIEW.jpg',
        alt: 'Cellowatt Complete Solar Solution Consultation poster',
        label: 'Consultation Process Series',
      },
      {
        src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET08_SWITCH-TO-SOLAR_POST-01_PREVIEW.jpg',
        alt: 'Switch to Solar with Cellowatt single post graphic',
        label: 'Brand Awareness Single Post',
      },
    ],
    conceptCount: 9,
    totalFilesCount: 28,
    keyFormatsSummary: 'High-res JPG (2160 × 2700 · 4:5)',
    hasCarouselsAndSeries: true,
    relatedCaseStudySlug: 'cellowatt',
    creativeOverview:
      'Solar buyers rarely purchase impulsively—they hesitate when power requirements, appliance loads, and installation steps feel technical or vague. Each piece in this kit translates solar education into plain visual language anchored in Cellowatt’s deep-green and vibrant-lime identity system.',
    assets: [
      {
        id: 'cellowatt-asset-03',
        assetNumber: 'Asset 03',
        title: 'Before You Go Solar — Buying Guide',
        type: 'Carousel',
        objective:
          'Educate prospective homeowners and business owners on matching appliances, day-to-night usage, and priorities before sizing a solar system.',
        creativeThinking:
          'Structured as a 6-slide visual walkthrough with clear slide numbering (01/06–06/06) so first-time solar buyers can save, revisit, and share the decision framework.',
        deliverables: '6 coordinated carousel slides',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-01_PREVIEW.jpg',
            alt: 'Slide 01 — Solar Buying Guide Cover: Before You Go Solar, Know What You Need',
            label: 'Slide 01 / 06 — Buying Guide Cover',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-02_PREVIEW.jpg',
            alt: 'Slide 02 — Cellowatt Solar Appliance Guide',
            label: 'Slide 02 / 06 — Solar Appliance Guide',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-03_PREVIEW.jpg',
            alt: 'Slide 03 — Appliances to Solar Power Needs',
            label: 'Slide 03 / 06 — Appliances to Solar Power Needs',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-04_PREVIEW.jpg',
            alt: 'Slide 04 — Day-to-Night Solar Usage Guide',
            label: 'Slide 04 / 06 — Day-to-Night Usage Guide',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-05_PREVIEW.jpg',
            alt: 'Slide 05 — Cellowatt Solar Priorities Infographic',
            label: 'Slide 05 / 06 — Solar Priorities Infographic',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET03_BEFORE-YOU-GO-SOLAR_SLIDE-06_PREVIEW.jpg',
            alt: 'Slide 06 — Start With the Right Assessment',
            label: 'Slide 06 / 06 — Start With the Right Assessment',
          },
        ],
      },
      {
        id: 'cellowatt-asset-04',
        assetNumber: 'Asset 04',
        title: 'One Brand, Different Energy Needs',
        type: 'Coordinated Campaign',
        objective:
          'Showcase Cellowatt’s capability across residential homes and commercial spaces within a single visual campaign.',
        creativeThinking:
          'Pairs split-frame architectural photography with dedicated home, business, and promotional frames that can run as a multi-day campaign or linked showcase.',
        deliverables: '4 coordinated campaign graphics',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET04_DIFFERENT-ENERGY-NEEDS_POST-01_PREVIEW.jpg',
            alt: 'One Brand, Different Energy Needs campaign opener',
            label: 'Piece 01 / 04 — Campaign Opener',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET04_HOME-SOLAR_POST-02_PREVIEW.jpg',
            alt: 'Solar Power for Your Home poster',
            label: 'Piece 02 / 04 — Home Solar',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET04_BUSINESS-SOLAR_POST-03_PREVIEW.jpg',
            alt: 'Powering Your Business Sustainably poster',
            label: 'Piece 03 / 04 — Commercial Solar',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET04_SOLUTIONS-PROMO_POST-04_PREVIEW.jpg',
            alt: 'Cellowatt Solar Solutions Promotional Poster',
            label: 'Piece 04 / 04 — Solutions Promotion',
          },
        ],
      },
      {
        id: 'cellowatt-asset-07',
        assetNumber: 'Asset 07',
        title: 'Complete Solar Consultation Process',
        type: 'Series',
        objective:
          'Walk prospective clients through Cellowatt’s end-to-end consultation, system planning, installation, and after-sales support workflow.',
        creativeThinking:
          'Positions Cellowatt as an engineering-led partner rather than an off-the-shelf hardware vendor, turning trust-building service steps into clear visual milestones.',
        deliverables: '5 coordinated consultation slides',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET07_CONSULTATION-PROCESS_SLIDE-01_PREVIEW.jpg',
            alt: 'Complete Solar Solution Consultation opener',
            label: 'Step 01 / 05 — Complete Solution',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET07_CONSULTATION-PROCESS_SLIDE-02_PREVIEW.jpg',
            alt: 'Understand Your Energy Needs consultation step',
            label: 'Step 02 / 05 — Understand Energy Needs',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET07_CONSULTATION-PROCESS_SLIDE-03_PREVIEW.jpg',
            alt: 'Design and Source solar planning step',
            label: 'Step 03 / 05 — Design & Source',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET07_CONSULTATION-PROCESS_SLIDE-04_PREVIEW.jpg',
            alt: 'Cellowatt Solar Installation Guide step',
            label: 'Step 04 / 05 — Professional Installation',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET07_CONSULTATION-PROCESS_SLIDE-05_PREVIEW.jpg',
            alt: 'Cellowatt Solar Support Consultation step',
            label: 'Step 05 / 05 — Ongoing Support',
          },
        ],
      },
      {
        id: 'cellowatt-asset-05',
        assetNumber: 'Asset 05',
        title: 'Solar Solutions & System Craft',
        type: 'Series',
        objective:
          'Reinforce quality engineering and tailored system sizing across varied environments.',
        creativeThinking:
          'Focuses on Cellowatt’s core design philosophy (“Good Results Start With Good Design”) to differentiate the brand in price-driven markets.',
        deliverables: '3 coordinated brand series posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET05_SOLAR-SOLUTION_POST-01_PREVIEW.jpg',
            alt: 'Cellowatt Solar Solution Poster',
            label: 'Piece 01 / 03 — Solar Solution',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET05_EVERY-SPACE_POST-02_PREVIEW.jpg',
            alt: 'Solar Solutions for Every Space',
            label: 'Piece 02 / 03 — Every Space',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET05_GOOD-DESIGN_POST-03_PREVIEW.jpg',
            alt: 'Good Results Start With Good Design',
            label: 'Piece 03 / 03 — Good Design Philosophy',
          },
        ],
      },
      {
        id: 'cellowatt-asset-08',
        assetNumber: 'Asset 08',
        title: 'Switch to Solar with Cellowatt',
        type: 'Single Post',
        objective:
          'Serve as a direct brand-awareness and transition call-to-action post for audiences considering clean energy.',
        creativeThinking:
          'Designed as a clean, standalone hero graphic that keeps the message crisp and instantly legible in fast-scrolling social feeds.',
        deliverables: '1 standalone post',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET08_SWITCH-TO-SOLAR_POST-01_PREVIEW.jpg',
            alt: 'Switch to Solar with Cellowatt standalone post',
            label: 'Standalone Post',
          },
        ],
      },
      {
        id: 'cellowatt-asset-09',
        assetNumber: 'Asset 09',
        title: 'Weekly Energy & Momentum Series',
        type: 'Series',
        objective:
          'Keep Cellowatt visible consistently at the start of the week with warm, uplifting brand touchpoints.',
        creativeThinking:
          'Balances heavy educational and technical posts with light, human-focused weekly greetings that retain brand colour discipline.',
        deliverables: '3 weekly communication posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET09_NEW-WEEK_POST-01_PREVIEW.jpg',
            alt: 'New Week, New Energy post',
            label: 'Piece 01 / 03 — New Week, New Energy',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET09_GOOD-ENERGY_POST-02_PREVIEW.jpg',
            alt: 'Good Energy, Great Things post',
            label: 'Piece 02 / 03 — Good Energy, Great Things',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET09_BRIGHT-BEGINNING_POST-03_PREVIEW.jpg',
            alt: 'Powering Every Bright Beginning post',
            label: 'Piece 03 / 03 — Bright Beginning',
          },
        ],
      },
      {
        id: 'cellowatt-asset-11',
        assetNumber: 'Asset 11',
        title: 'Friday & Weekend Lifestyle Notes',
        type: 'Series',
        objective:
          'Humanise the brand toward the end of the workweek with calm, lifestyle-oriented visual greetings.',
        creativeThinking:
          'Connects reliable home comfort with relaxed weekend living so Cellowatt stays part of everyday conversation without constant hard selling.',
        deliverables: '2 lifestyle greeting posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET11_HELLO-FRIDAY_POST-01_PREVIEW.jpg',
            alt: 'Hello, Friday — A little more time for the things that make life brighter',
            label: 'Piece 01 / 02 — Hello, Friday',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET11_WEEKEND_POST-02_PREVIEW.jpg',
            alt: 'Cellowatt Weekend lifestyle post',
            label: 'Piece 02 / 02 — Weekend',
          },
        ],
      },
      {
        id: 'cellowatt-asset-02',
        assetNumber: 'Asset 02',
        title: 'New Year 2027 Solar Showcase',
        type: 'Coordinated Campaign',
        objective:
          'Mark the turn of 2027 with a coordinated trio of New Year greetings, showcase frames, and consultation prompts.',
        creativeThinking:
          'Combines celebratory goodwill with Cellowatt’s core consultation message so seasonal visibility still reinforces brand positioning.',
        deliverables: '3 seasonal campaign posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        seasonal: true,
        seasonalNote: 'Time-specific: New Year 2027 seasonal communication',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET02_NEW-YEAR-2027_POST-01_PREVIEW.jpg',
            alt: 'Cellowatt Solar New Year 2027 graphic',
            label: 'Piece 01 / 03 — New Year 2027',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET02_NEW-YEAR-SHOWCASE_POST-02_PREVIEW.jpg',
            alt: 'Cellowatt New Year Solar Showcase graphic',
            label: 'Piece 02 / 03 — New Year Showcase',
          },
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET02_NEW-YEAR-CONSULTATION_POST-03_PREVIEW.jpg',
            alt: 'Cellowatt Solar Consultation 2027 graphic',
            label: 'Piece 03 / 03 — New Year Consultation',
          },
        ],
      },
      {
        id: 'cellowatt-asset-10',
        assetNumber: 'Asset 10',
        title: 'Brighter 2027 Appreciation Greeting',
        type: 'Single Post',
        objective:
          'Thank customers and audience members for trusting Cellowatt and welcome them into 2027.',
        creativeThinking:
          'Pairs warm sunset architectural imagery with client appreciation copy that closes or opens the year on a relationship-building note.',
        deliverables: '1 standalone seasonal greeting',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '2160 × 2700 px (4:5)',
        seasonal: true,
        seasonalNote: 'Time-specific: Welcome 2027 greeting',
        previewImages: [
          {
            src: '/brand-asset-kits/cellowatt/CELLOWATT_ASSET10_BRIGHTER-2027_POST-01_PREVIEW.jpg',
            alt: 'Here’s to a Brighter 2027 — Cellowatt client appreciation post',
            label: 'Welcome 2027 Greeting',
          },
        ],
      },
    ],
    benefits: [
      {
        title: 'Visual & Messaging Consistency',
        description:
          'Every graphic follows Cellowatt’s exact logo lockup, colour palette, and typographic voice so feeds stay unified across campaigns.',
      },
      {
        title: 'Time-Saving Content Library',
        description:
          '28 pre-designed visual exports eliminate blank-page guesswork and reduce turnaround time when scheduling weekly or seasonal posts.',
      },
      {
        title: 'Balanced Communication Mix',
        description:
          'Combines buyer education, service positioning, process transparency, weekly check-ins, and 2027 seasonal greetings.',
      },
      {
        title: 'Reusable Evergreen Core',
        description:
          '7 of the 9 visual collections (24 posts/slides) are evergreen for ongoing rotation, with the 4 New Year 2027 assets clearly marked time-specific.',
      },
      {
        title: 'Clean, Ready-to-Publish Files',
        description:
          'Website previews display a protective copyright seal; the purchased download folder contains unwatermarked 2160 × 2700 px JPGs.',
      },
    ],
    includedFiles: [
      '28 high-resolution publish-ready JPG graphics (2160 × 2700 px, 4:5 portrait ratio)',
      'Clean _FINAL exports free of the website copyright stamp',
      'Organised naming across 9 visual asset collections (2 educational/process carousels, 4 campaign/series sets, 1 standalone brand post, and 2 time-specific 2027 greeting sets)',
      'Digital download access delivered directly after Selar checkout',
    ],
    licenceSummary:
      'Brand-specific commercial usage kit built around Cellowatt Solar Solutions’ identity. Intended for Cellowatt’s authorised team and official brand channels (or expressly approved usage). Not sold as a generic white-label template for unrelated solar companies.',
    deliverySummary:
      'Completed purchase on Selar unlocks immediate access to the configured digital download package (or controlled Google Drive folder link) containing all 28 unwatermarked JPG exports.',
    editableSourceNote:
      'Includes high-resolution, publish-ready JPG exports (2160 × 2700 px). Editable Figma source files are not bundled in the standard download; custom adaptations or editable handoff can be discussed separately.',
    faqs: [
      {
        question: 'Who is the Cellowatt Marketing Asset Kit built for?',
        answer:
          'It was created specifically around Cellowatt Solar Solutions’ logo, palette, and consultation positioning. It is intended for Cellowatt’s authorised representatives or officially approved brand channels.',
      },
      {
        question: 'Do the purchased files contain the copyright stamp shown in previews?',
        answer:
          'No. All website previews include the AL-AMEEN A. copyright seal for display protection. Once purchased, every file in your download folder is clean and free of the stamp.',
      },
      {
        question: 'What exact formats and dimensions are included?',
        answer:
          'You receive 28 publish-ready JPG images sized at 2160 × 2700 px (4:5 Instagram/social portrait aspect ratio), organised across 9 visual collections. (Video/motion concepts are not part of this kit.)',
      },
      {
        question: 'Which assets are evergreen vs. time-specific?',
        answer:
          'Assets 03, 04, 05, 07, 08, 09, and 11 (24 visuals total) are evergreen for ongoing use. Assets 02 and 10 (4 visuals total) are explicitly crafted for 2027 New Year greetings.',
      },
      {
        question: 'How do I receive the kit after paying on Selar?',
        answer:
          'After completing checkout through Selar, you receive automatic digital delivery instructions or access to the private download folder containing the unwatermarked _FINAL files.',
      },
      {
        question: 'Can I request edits, custom dimensions, or ongoing design work?',
        answer:
          'Yes. If you need customisations, fresh seasonal sets, or editable source arrangements beyond the standard JPG bundle, reach out via the portfolio contact form.',
      },
    ],
    status: 'published',
    featured: true,
  },
  {
    slug: 'grey-marketing-asset-kit',
    name: 'GREY Marketing Asset Kit',
    brandName: 'GREY Chemicals & Fumigation Services',
    category: 'Pest Control & Fumigation',
    industry: 'Pest Control & Fumigation',
    shortDescription:
      'A complete 10-part visual collection (39 publish-ready graphics) tailored to GREY’s residential, commercial, and educational pest-control communication.',
    longDescription:
      'Built specifically around GREY Chemicals & Fumigation Services’ navy-and-orange brand identity, this bundle spans service promotion, pantry pest identification carousels, home protection checklists, a 4-step service workflow, lifestyle reassurance posts, and seasonal festive sets.',
    priceDisplay: '₦60,000',
    originalPriceDisplay: '₦100,000',
    offerBadge: 'End-of-Year Client Appreciation Offer',
    offerNote:
      'Discounted from ₦100,000 to ₦60,000 as an end-of-year appreciation offer for GREY ahead of the new year.',
    selarUrl: '', // TODO: Paste live Selar product checkout URL for GREY Marketing Asset Kit
    heroImage: '/brand-asset-kits/grey/GREY_HERO_COMPOSITE_PREVIEW.jpg',
    heroAlt:
      'Composed preview of GREY Marketing Asset Kit graphics including Cleaner Safer Space, Pantry Pest Warning, and Meet the Pest Control Process',
    previewGallery: [
      {
        src: '/brand-asset-kits/grey/GREY_ASSET02_CLEANER-LIVING-SPACE_SLIDE-01_PREVIEW.jpg',
        alt: 'GREY — A Cleaner, Safer Space Starts Here carousel cover',
        label: 'Service Overview (Carousel Cover)',
      },
      {
        src: '/brand-asset-kits/grey/GREY_ASSET03_PANTRY-PEST-WARNING_SLIDE-01_PREVIEW.jpg',
        alt: 'GREY — Know the Signs, Act Early pantry pest educational infographic',
        label: 'Pantry Pest Guide (Carousel)',
      },
      {
        src: '/brand-asset-kits/grey/GREY_ASSET07_HOME-CHECKLIST-COVER_SLIDE-01_PREVIEW.jpg',
        alt: 'GREY — Home Protection Checklist carousel cover',
        label: 'Home Protection Checklist',
      },
      {
        src: '/brand-asset-kits/grey/GREY_ASSET08_PROCESS-COVER_SLIDE-01_PREVIEW.jpg',
        alt: 'GREY — Meet the Pest Control Process carousel cover',
        label: '4-Step Service Process',
      },
    ],
    conceptCount: 10,
    totalFilesCount: 39,
    keyFormatsSummary: 'High-res JPG (1080 × 1350 · 4:5)',
    hasCarouselsAndSeries: true,
    creativeOverview:
      'Fumigation and pest-control services rely heavily on professionalism, hygiene reassurance, and clear inspection workflows. Rather than generic fear-based stock flyers, this collection positions GREY with clean architectural spaces, helpful preventative checklists, and transparent service steps.',
    assets: [
      {
        id: 'grey-asset-02',
        assetNumber: 'Asset 02',
        title: 'A Cleaner, Safer Space — Service Carousel',
        type: 'Carousel',
        objective:
          'Introduce GREY’s full service range across homes, commercial workplaces, and supervised pest-management supplies.',
        creativeThinking:
          'Uses a 5-slide numbered structure (01/05–05/05) moving smoothly from aspirational clean rooms into residential, workplace, equipment, and expert consultation clarity.',
        deliverables: '5 coordinated carousel slides',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET02_CLEANER-LIVING-SPACE_SLIDE-01_PREVIEW.jpg',
            alt: 'Slide 01 — A Cleaner, Safer Space Starts Here',
            label: 'Slide 01 / 05 — Living Space Opener',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET02_RESIDENTIAL-FUMIGATION_SLIDE-02_PREVIEW.jpg',
            alt: 'Slide 02 — Residential Fumigation Service Poster',
            label: 'Slide 02 / 05 — Residential Services',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET02_COMMERCIAL-WORKPLACE_SLIDE-03_PREVIEW.jpg',
            alt: 'Slide 03 — Commercial Workplace Pest Control',
            label: 'Slide 03 / 05 — Commercial Workplaces',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET02_SUPPLIES-IN-ACTION_SLIDE-04_PREVIEW.jpg',
            alt: 'Slide 04 — Pest Management Supplies in Action',
            label: 'Slide 04 / 05 — Supplies in Action',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET02_FUMIGATION-GUIDANCE_SLIDE-05_PREVIEW.jpg',
            alt: 'Slide 05 — GREY Fumigation Guidance Poster',
            label: 'Slide 05 / 05 — Guidance & Next Step',
          },
        ],
      },
      {
        id: 'grey-asset-03',
        assetNumber: 'Asset 03',
        title: 'Know the Signs, Act Early — Pantry Pest Guide',
        type: 'Carousel',
        objective:
          'Help households spot early indicators of pantry pest activity—droppings, chewed packaging, and repeated sightings—before infestations spread.',
        creativeThinking:
          'Transforms technical inspection warning signs into clean visual callouts and step-by-step guidance slides built for saving and sharing.',
        deliverables: '6 educational infographic slides',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET03_PANTRY-PEST-WARNING_SLIDE-01_PREVIEW.jpg',
            alt: 'Slide 01 — Know the signs. Act early. Pantry Pest Warning Infographic',
            label: 'Slide 01 / 06 — Warning Cover',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET03_DROPPINGS-OR-TRACES_SLIDE-02_PREVIEW.jpg',
            alt: 'Slide 02 — Unusual Droppings or Traces',
            label: 'Slide 02 / 06 — Droppings or Traces',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET03_DAMAGED-PACKAGING_SLIDE-03_PREVIEW.jpg',
            alt: 'Slide 03 — Damaged Food Packaging Infographic',
            label: 'Slide 03 / 06 — Damaged Packaging',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET03_REPEATED-SIGHTINGS_SLIDE-04_PREVIEW.jpg',
            alt: 'Slide 04 — Repeated Sightings, Professional Assessment',
            label: 'Slide 04 / 06 — Repeated Sightings',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET03_PEST-IDENTIFICATION_SLIDE-05_PREVIEW.jpg',
            alt: 'Slide 05 — Pest Identification Guide',
            label: 'Slide 05 / 06 — Pest Identification',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET03_RIGHT-GUIDANCE_SLIDE-06_PREVIEW.jpg',
            alt: 'Slide 06 — Get the Right Guidance Poster',
            label: 'Slide 06 / 06 — Professional Guidance',
          },
        ],
      },
      {
        id: 'grey-asset-07',
        assetNumber: 'Asset 07',
        title: 'A Home Protection Checklist',
        type: 'Carousel',
        objective:
          'Deliver practical preventive hygiene habits—food storage, waste management, and entry-point checks—alongside when to call professionals.',
        creativeThinking:
          'Positions GREY as a helpful household advisor by giving actionable value before concluding with a natural handover to GREY’s fumigation team.',
        deliverables: '5 checklist carousel slides',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET07_HOME-CHECKLIST-COVER_SLIDE-01_PREVIEW.jpg',
            alt: 'Slide 01 — A Home Protection Checklist cover',
            label: 'Slide 01 / 05 — Checklist Cover',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET07_STORE-FOOD-PROPERLY_SLIDE-02_PREVIEW.jpg',
            alt: 'Slide 02 — Store Food Properly',
            label: 'Slide 02 / 05 — Store Food Properly',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET07_MANAGE-WASTE_SLIDE-03_PREVIEW.jpg',
            alt: 'Slide 03 — Manage Kitchen Waste',
            label: 'Slide 03 / 05 — Manage Kitchen Waste',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET07_ENTRY-POINTS_SLIDE-04_PREVIEW.jpg',
            alt: 'Slide 04 — Check Entry Points and Hidden Areas',
            label: 'Slide 04 / 05 — Entry Points & Hidden Areas',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET07_BEYOND-CHECKLIST_SLIDE-05_PREVIEW.jpg',
            alt: 'Slide 05 — Beyond the Checklist: Professional Pest Control',
            label: 'Slide 05 / 05 — Professional Pest Control',
          },
        ],
      },
      {
        id: 'grey-asset-08',
        assetNumber: 'Asset 08',
        title: 'Meet the Pest Control Process (4-Step Flow)',
        type: 'Carousel',
        objective:
          'Demystify what happens after a customer reaches out: Enquire → Assess → Discuss → Proceed.',
        creativeThinking:
          'Features a consistent bottom stepper across slides so first-time customers know exactly what to expect before booking an inspection.',
        deliverables: '5 process carousel slides',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET08_PROCESS-COVER_SLIDE-01_PREVIEW.jpg',
            alt: 'Slide 01 — Meet the Pest Control Process cover',
            label: 'Slide 01 / 05 — Process Cover',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET08_STEP-01-ENQUIRE_SLIDE-02_PREVIEW.jpg',
            alt: 'Slide 02 — Step 01 Enquire: Share Your Space Concern',
            label: 'Slide 02 / 05 — 01 Enquire',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET08_STEP-02-ASSESS_SLIDE-03_PREVIEW.jpg',
            alt: 'Slide 03 — Step 02 Assess: Understand the issue and environment',
            label: 'Slide 03 / 05 — 02 Assess',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET08_STEP-03-DISCUSS_SLIDE-04_PREVIEW.jpg',
            alt: 'Slide 04 — Step 03 Discuss the suitable approach',
            label: 'Slide 04 / 05 — 03 Discuss',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET08_STEP-04-PROCEED_SLIDE-05_PREVIEW.jpg',
            alt: 'Slide 05 — Step 04 Proceed: Contact GREY to discuss your needs',
            label: 'Slide 05 / 05 — 04 Proceed & Contact',
          },
        ],
      },
      {
        id: 'grey-asset-01',
        assetNumber: 'Asset 01',
        title: 'Living Room Protection Ad Campaign',
        type: 'Coordinated Campaign',
        objective:
          'Drive service awareness and enquiries with crisp, high-trust residential imagery.',
        creativeThinking:
          'Connects warm interior environments directly to GREY’s safe, structured service approach and direct contact prompt.',
        deliverables: '3 coordinated campaign posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET01_MODERN-LIVING-PROTECTION_POST-01_PREVIEW.jpg',
            alt: 'Modern Living Room Protection Advertisement',
            label: 'Piece 01 / 03 — Living Room Protection',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET01_PROFESSIONAL-APPROACH_POST-02_PREVIEW.jpg',
            alt: 'Professional Pest Control Approach',
            label: 'Piece 02 / 03 — Professional Approach',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET01_CONTACT-SERVICE-AD_POST-03_PREVIEW.jpg',
            alt: 'Contact Us Fumigation Service Ad',
            label: 'Piece 03 / 03 — Contact Service Ad',
          },
        ],
      },
      {
        id: 'grey-asset-04',
        assetNumber: 'Asset 04',
        title: 'Kitchen & Weekend Peace-of-Mind Series',
        type: 'Series',
        objective:
          'Connect daily family kitchen moments with calm weekend reassurance.',
        creativeThinking:
          'Frames pest prevention around protecting shared spaces and family comfort rather than clinical chemical language.',
        deliverables: '3 lifestyle series posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET04_KITCHEN-MOMENTS_POST-01_PREVIEW.jpg',
            alt: 'Moments Made in the Kitchen',
            label: 'Piece 01 / 03 — Kitchen Moments',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET04_CARE-LESS-WASTE_POST-02_PREVIEW.jpg',
            alt: 'A Little Care, Less Waste',
            label: 'Piece 02 / 03 — Less Waste',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET04_WEEKEND-WORRIES_POST-03_PREVIEW.jpg',
            alt: 'Weekend Worries, Professionally Handled',
            label: 'Piece 03 / 03 — Weekend Peace of Mind',
          },
        ],
      },
      {
        id: 'grey-asset-06',
        assetNumber: 'Asset 06',
        title: 'Month-End Pantry Check Series',
        type: 'Series',
        objective:
          'Encourage routine end-of-month storage checks paired with GREY’s service guarantee.',
        creativeThinking:
          'Taps into natural end-of-month household restocking habits to keep GREY relevant on a monthly cadence.',
        deliverables: '2 coordinated reminder posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET06_MONTH-END-PANTRY_POST-01_PREVIEW.jpg',
            alt: 'Month-End Pantry Checklists',
            label: 'Piece 01 / 02 — Month-End Pantry',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET06_PEACE-OF-MIND_POST-02_PREVIEW.jpg',
            alt: 'Peace of Mind Pest Protection',
            label: 'Piece 02 / 02 — Peace of Mind Protection',
          },
        ],
      },
      {
        id: 'grey-asset-09',
        assetNumber: 'Asset 09',
        title: 'Home & Workspace Protection Pair',
        type: 'Series',
        objective:
          'Target both homeowners and facility managers with clear, dual-audience service ads.',
        creativeThinking:
          'Separates residential peace of mind from workplace productivity standards using matching visual hierarchy.',
        deliverables: '2 dual-audience service posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET09_PEACE-AT-HOME_POST-01_PREVIEW.jpg',
            alt: 'Peace of Mind Starts at Home',
            label: 'Piece 01 / 02 — Home Protection',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET09_WORKSPACE-PROTECTION_POST-02_PREVIEW.jpg',
            alt: 'Workspace Protection Service Ad',
            label: 'Piece 02 / 02 — Workspace Protection',
          },
        ],
      },
      {
        id: 'grey-asset-05',
        assetNumber: 'Asset 05',
        title: 'January & Monthly Reset Series',
        type: 'Series',
        objective:
          'Welcome a new month or January fresh start while linking tidy spaces to productive living.',
        creativeThinking:
          'Pairs crisp interior optimism with monthly scheduling reminders tailored to January and new-month resets.',
        deliverables: '3 seasonal/monthly greeting posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        seasonal: true,
        seasonalNote: 'Time-specific: January & new-month greeting series',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET05_HELLO-JANUARY_POST-01_PREVIEW.jpg',
            alt: 'Hello, January: Modern Spaces',
            label: 'Piece 01 / 03 — Hello January',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET05_BETTER-MONTH_POST-02_PREVIEW.jpg',
            alt: 'Make Room for a Better Month',
            label: 'Piece 02 / 03 — Better Month',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET05_PRODUCTIVE-MONTH_POST-03_PREVIEW.jpg',
            alt: 'Productive and Protected Month',
            label: 'Piece 03 / 03 — Productive & Protected',
          },
        ],
      },
      {
        id: 'grey-asset-10',
        assetNumber: 'Asset 10',
        title: 'Festive Christmas & Hello 2027 Story Series',
        type: 'Coordinated Campaign',
        objective:
          'Engage audiences during the Christmas holidays and 2027 transition with playful storytelling tied back to home protection.',
        creativeThinking:
          'Blends festive holiday narrative (“Santa Discovers an Uninvited Visitor”) with brand-aligned New Year 2027 goodwill.',
        deliverables: '5 festive & New Year posts',
        format: 'JPG (Clean _FINAL without copyright stamp)',
        dimensions: '1080 × 1350 px (4:5)',
        seasonal: true,
        seasonalNote: 'Time-specific: Christmas & New Year 2027 campaign',
        previewImages: [
          {
            src: '/brand-asset-kits/grey/GREY_ASSET10_CHRISTMAS-WISHLIST_POST-01_PREVIEW.jpg',
            alt: 'Santa’s Cozy Christmas Wish List',
            label: 'Piece 01 / 05 — Christmas Wish List',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET10_CHRISTMAS-GREETING_POST-02_PREVIEW.jpg',
            alt: 'Cozy Santa Christmas Greeting Poster',
            label: 'Piece 02 / 05 — Christmas Greeting',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET10_CHRISTMAS-VISITOR_POST-03_PREVIEW.jpg',
            alt: 'Santa Discovers an Uninvited Visitor',
            label: 'Piece 03 / 05 — Uninvited Visitor Story',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET10_CHRISTMAS-PROTECTED_POST-04_PREVIEW.jpg',
            alt: 'A Better-Protected Space',
            label: 'Piece 04 / 05 — Better-Protected Space',
          },
          {
            src: '/brand-asset-kits/grey/GREY_ASSET10_HELLO-2027_POST-05_PREVIEW.jpg',
            alt: 'Hello 2027: New Beginnings',
            label: 'Piece 05 / 05 — Hello 2027',
          },
        ],
      },
    ],
    benefits: [
      {
        title: 'Trustworthy Visual Hygiene Standards',
        description:
          'Replaces generic clip-art flyers with calm, clean interior photography and structured navy-and-orange brand typography.',
      },
      {
        title: 'Ready-Made Educational Carousels',
        description:
          'Three multi-slide guides (Service Overview, Pantry Pest Warning, and Home Protection Checklist) plus a 4-step service walkthrough.',
      },
      {
        title: 'Balanced Year-Round & Seasonal Coverage',
        description:
          '31 evergreen service, checklist, and reassurance posts alongside 8 clearly labelled January, Christmas, and 2027 seasonal assets.',
      },
      {
        title: 'Faster Publishing Cadence',
        description:
          'Eliminates needing to brief a designer for routine monthly, weekend, educational, or promotional posts.',
      },
      {
        title: 'Unwatermarked Final Exports',
        description:
          'All 39 files are delivered cleanly without the AL-AMEEN A. preview copyright seal shown on the portfolio gallery.',
      },
    ],
    includedFiles: [
      '39 high-resolution publish-ready JPG graphics (1080 × 1350 px, 4:5 portrait ratio)',
      'Clean _FINAL exports free of the website copyright stamp',
      '10 structured visual collections: 4 multi-slide carousels, 4 coordinated campaign/lifestyle sets, and 2 time-specific festive/January sets',
      'Visual-only static graphic bundle delivered via Selar digital download after checkout',
    ],
    licenceSummary:
      'Brand-specific asset collection crafted around GREY Chemicals & Fumigation Services’ identity and contact channels. Intended for GREY’s official team and authorised use rather than generic resale to competing pest-control brands.',
    deliverySummary:
      'Completed checkout on Selar provides direct access to the configured digital download or private delivery folder with all 39 clean, unwatermarked JPG exports.',
    editableSourceNote:
      'Includes 39 publish-ready JPG graphics (1080 × 1350 px). Editable design source files are not included in the standard download unless arranged separately.',
    faqs: [
      {
        question: 'Who is the GREY Marketing Asset Kit intended for?',
        answer:
          'This collection was built specifically around GREY Chemicals & Fumigation Services’ logo, visual language, and phone/email details. It is intended for GREY’s authorised representatives and official channels.',
      },
      {
        question: 'Will the purchased files have the copyright stamp?',
        answer:
          'No. The copyright seal appears only on website previews. Your purchased delivery contains the clean, unwatermarked JPG exports ready for publishing.',
      },
      {
        question: 'Are any video files included in this kit?',
        answer:
          'No. This is a visual-only graphic bundle containing 39 high-resolution 1080 × 1350 px JPG assets organised across 10 collections.',
      },
      {
        question: 'Which posts are time-specific vs. reusable all year?',
        answer:
          'Assets 01, 02, 03, 04, 06, 07, 08, and 09 (31 visuals) are evergreen. Asset 05 (Hello January / New Month) and Asset 10 (Christmas & Hello 2027) are labelled time-specific for seasonal publishing.',
      },
      {
        question: 'How does payment and delivery work?',
        answer:
          'Clicking Purchase opens Selar checkout. Once payment clears, Selar triggers instant digital delivery instructions or access to the organised download folder.',
      },
      {
        question: 'Can contact numbers, dates, or layouts be customised later?',
        answer:
          'Yes. Custom adaptations, updated dates, or fresh campaigns can be requested directly through the portfolio contact section.',
      },
    ],
    status: 'published',
    featured: true,
  },
];

export function getPublishedKits(): BrandAssetKit[] {
  return brandAssetKits.filter((kit) => kit.status === 'published');
}

export function getActiveKitCategories(): KitCategory[] {
  const published = getPublishedKits();
  return kitCategories.filter((cat) => published.some((kit) => kit.category === cat));
}
