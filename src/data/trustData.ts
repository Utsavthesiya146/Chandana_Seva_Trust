export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProgramItem {
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  src: string;
  poster?: string;
  title: string;
  location: string;
  date: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalPolicy {
  id: 'privacy' | 'terms' | 'tax80g';
  title: string;
  updated: string;
  paragraphs: string[];
}

export const TRUST_INFO = {
  name: 'Chandana Seva Trust',
  kannadaName: 'ಚಂದನ ಸೇವಾ ಟ್ರಸ್ಟ್',
  founderName: 'Akash HC',
  founderRole: 'Founder & Managing Trustee',
  founderPhoto: '/assets/aistudio/image_8d1040c5.webp',
  logo: '/assets/aistudio/image_a0a742e5.webp',
  heroBackground: '/src/assets/images/hero_rural_classroom_warmth_1797314136471.webp',
  phoneDisplay: '+91 97393 43808',
  phoneRaw: '9739343808',
  whatsappUrl:
    'https://wa.me/919739343808?text=Namaskara%2C%20I%20would%20like%20to%20know%20more%20about%20supporting%20Chandana%20Seva%20Trust.',
  email: 'Reach.chandanasevaTrust@gmail.com',
  bank: {
    accountName: 'M/S. CHANDANA SEVA TRUST',
    bankName: 'ICICI Bank',
    upiId: 'MSCHANDANASEVATRUST.eazypay@icici',
    qrStandeeImage: '/assets/aistudio/chandana_seva_trust_verified_qr_5a49e5b5.png',
  },
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '1,250+',
    label: 'Students Equipped',
    detail: 'School uniforms, winter sweaters & study kits distributed',
  },
  {
    value: '18+',
    label: 'Rural Schools Reached',
    detail: 'Government primary schools supported across Chikkamagaluru',
  },
  {
    value: '450+',
    label: 'Families Supported',
    detail: 'Essential dry-ration food kits and humanitarian relief',
  },
  {
    value: '100%',
    label: 'Direct Grassroots Drives',
    detail: 'Transparent hand-delivery with school & SDMC participation',
  },
];

export const CORE_PROGRAMS: ProgramItem[] = [
  {
    title: 'Student Winter Wear & School Uniform Drives',
    category: 'Rural Education Support',
    image: '/src/assets/images/service_winter_sweaters_uniforms_1797314138108.webp',
    imageAlt: 'Warm knitted red and navy winter sweaters and school uniform sets arranged for rural primary students',
    summary:
      'Chikkamagaluru experiences chilly monsoon and winter mornings. Working directly with headmasters and School Development & Monitoring Committees (SDMC), Chandana Seva Trust delivers tailored sweaters and complete school uniforms so children attend class comfortably and with dignity.',
    highlights: [
      'Direct sizing coordination with Government Lower Primary Schools (GLPS)',
      'On-campus distribution alongside parents, teachers, and SDMC members',
      'Documented school-by-school handover drives including Hampapura & Kodehalli',
    ],
  },
  {
    title: 'Notebooks, Bags & Learning Materials',
    category: 'Academic Continuity',
    image: '/src/assets/images/service_notebooks_learning_kits_1797314138634.webp',
    imageAlt: 'Fresh notebooks, colorful pencils, geometry boxes, and school backpacks stacked on a sunlit classroom desk',
    summary:
      'To reduce financial strain on rural agricultural and daily-wage families at the start of the academic term, we equip primary school learners with ruled notebooks, stationery kits, and classroom learning essentials.',
    highlights: [
      'Term-ready book sets for primary & lower-primary students',
      'Support for rural school libraries and classroom teaching aids',
      'Encouraging zero-dropout attendance across remote villages',
    ],
  },
  {
    title: 'Family Food Kits & Community Meals',
    category: 'Nutrition & Relief',
    image: '/src/assets/images/service_family_food_kits_1797314138741.webp',
    imageAlt: 'Packed dry-ration family food relief kits with rice, lentils, and cooking staples ready for community distribution',
    summary:
      'During times of seasonal hardship, medical distress, or family emergencies, the Trust organizes essential grocery kits and community meal drives to ensure vulnerable households and elderly residents have reliable nourishment.',
    highlights: [
      'Balanced dry-ration kits for underserved households',
      'Compassionate outreach led by local volunteers in Chikkamagaluru',
      'Urgent relief support coordinated with community elders',
    ],
  },
  {
    title: 'Environmental Stewardship & Health Awareness',
    category: 'Civic & Eco Care',
    image: '/src/assets/images/service_eco_saplings_campus_1797314140428.webp',
    imageAlt: 'Young green tree saplings in natural coconut husk and terracotta planters along a sunlit rural school verandah',
    summary:
      'Every school visit blends material aid with values of environmental care—gifting young saplings in recycled planters to classrooms and promoting clean, healthy learning spaces.',
    highlights: [
      'Classroom sapling & kitchen-garden initiatives with students',
      'Recognizing dedicated teachers maintaining clean rural campuses',
      'Medical & emergency aid referrals for rural families',
    ],
  },
];

export const WHY_TRUST_POINTS = [
  {
    title: 'Verified Institutional Banking',
    description:
      'All contributions are routed directly into M/S. CHANDANA SEVA TRUST at ICICI Bank via verified UPI and banking channels.',
  },
  {
    title: 'Zero-Intermediary Field Delivery',
    description:
      'Trustees and volunteers personally visit each government school and community center to hand-deliver uniforms, sweaters, and supplies.',
  },
  {
    title: 'Accountable 80G & 12A Records',
    description:
      'Structured for donor accountability with verifiable UTR tracking, official receipt issuance, and documented field photo and video records.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'photo-uniform-drive',
    type: 'photo',
    src: '/assets/aistudio/image_bb029114.webp',
    title: 'School Uniform Distribution Drive',
    location: 'Government Primary School, Chikkamagaluru',
    date: 'January 2025',
    caption:
      'Young students seated together in uniform ahead of the fresh school uniform bundle handover organized by Chandana Seva Trust.',
  },
  {
    id: 'photo-hampapura-group',
    type: 'photo',
    src: '/assets/aistudio/image_771bfb11.webp',
    title: 'GLPS Hampapura Sweater & Sapling Program',
    location: 'Hampapura, Chikkamagaluru',
    date: 'July 2026',
    caption:
      'Students dressed in newly distributed warm red sweaters alongside teachers, SDMC representatives, and Chandana Seva Trust members.',
  },
  {
    id: 'photo-classroom-distribution',
    type: 'photo',
    src: '/assets/aistudio/image_c6383e8d.webp',
    title: 'Handing Over Sweaters & Green Saplings',
    location: 'Government Lower Primary School, Hampapura',
    date: 'July 2026',
    caption:
      'Trust members warmly distributing winter sweaters to students while sharing potted saplings for the school garden.',
  },
  {
    id: 'photo-kodehalli-address',
    type: 'photo',
    src: '/assets/aistudio/image_ef14a03c.webp',
    title: 'Free Sweater Distribution Ceremony',
    location: 'Government School, Kodehalli',
    date: 'July 2026',
    caption:
      'Addressing students and educators during the free sweater distribution ceremony organized by Chandana Seva Trust.',
  },
  {
    id: 'photo-hampapura-students',
    type: 'photo',
    src: '/assets/aistudio/image_86f8c354.webp',
    title: 'Young Learners & Eco-Club Display',
    location: 'Hampapura Primary School',
    date: 'July 2026',
    caption:
      'Primary school children wearing their new winter sweaters beside classroom saplings grown in repurposed coconut shells.',
  },
  {
    id: 'photo-trust-gathering',
    type: 'photo',
    src: '/assets/aistudio/image_5620bb07.webp',
    title: 'Community & School Leadership Meet',
    location: 'Chikkamagaluru',
    date: '2025–2026',
    caption:
      'Trustees, local elders, and educators seated together with packed uniform and sweater bundles ready for distribution.',
  },
  {
    id: 'video-prayer-drive',
    type: 'video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_5.17.22_PM_130c6caa.mp4',
    poster: '/assets/aistudio/image_5620bb07.webp',
    title: 'Morning Invocation & Classroom Outreach',
    location: 'Government Primary School',
    date: 'Field Recording',
    caption:
      'Teachers, Trust members, and students opening a school supply distribution program with a traditional Kannada invocation.',
  },
  {
    id: 'video-speech-drive',
    type: 'video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_5.17.22_PM__1__cfb45654.mp4',
    poster: '/assets/aistudio/image_c6383e8d.webp',
    title: 'Trustee Address & Sweater Handover',
    location: 'GLPS Chikkamagaluru',
    date: 'Field Recording',
    caption:
      'Addressing the SDMC, headmaster, and students on campus cleanliness and delivering requested winter sweaters.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'When we requested warm sweaters for our lower primary students before the heavy rains, Akash HC’s initiative responded within days. Every child walked home wearing a well-fitted sweater, and attendance during the monsoon improved noticeably.',
    author: 'Headmaster & Teaching Staff',
    role: 'Government Lower Primary School',
    context: 'Hampapura, Chikkamagaluru · Winter Relief Drive',
  },
  {
    id: 'test-2',
    quote:
      'What sets Chandana Seva Trust apart is that their team sits with our SDMC members and parents directly inside the classroom. Seeing bundles of uniforms and books delivered transparently gives our village real confidence.',
    author: 'SDMC Parent Representative',
    role: 'School Development & Monitoring Committee',
    context: 'Chikkamagaluru Rural · Uniform Distribution',
  },
  {
    id: 'test-3',
    quote:
      'Volunteering with Akash HC’s initiative showed me how thoughtfully every rupee is spent. From verifying each child’s uniform size to gifting saplings alongside school supplies, every drive is deeply personal and accountable.',
    author: 'Padmarekha & Volunteer Team',
    role: 'Trust Member & Field Coordinator',
    context: 'Chikkamagaluru · Community Outreach',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are contributions to Chandana Seva Trust eligible for Section 80G tax deductions?',
    answer:
      'Chandana Seva Trust operates as a charitable trust under Section 80G and 12A provisions of the Indian Income Tax Act. Eligible contributions qualify for statutory tax deduction receipts once verified. After donating via UPI or bank transfer, submit your UTR reference and PAN in the Request 80G Receipt tab to receive an official receipt from the Trust.',
  },
  {
    id: 'faq-2',
    question: 'How can I donate quickly using UPI, Google Pay, or PhonePe?',
    answer:
      'You can scan our official ICICI Bank QR standee in the Donate section or pay directly to our verified UPI ID: MSCHANDANASEVATRUST.eazypay@icici using BHIM, Google Pay, PhonePe, CRED, or iMobile.',
  },
  {
    id: 'faq-3',
    question: 'How does the Trust select schools and families for distribution drives?',
    answer:
      'Our field team collaborates directly with Government Lower Primary School (GLPS) headmasters, SDMC committees, and local community leaders in Chikkamagaluru to assess genuine needs—such as winter sweaters, uniforms, books, or family food kits—before organizing each drive.',
  },
  {
    id: 'faq-4',
    question: 'Can I volunteer or sponsor a specific school drive?',
    answer:
      'Yes. Individuals, alumni groups, and local businesses can sponsor sweaters, notebooks, or food kits for a specific school or join us on-site during distribution days. Reach out via the Contact form or WhatsApp (+91 97393 43808) to coordinate.',
  },
  {
    id: 'faq-5',
    question: 'Where does Chandana Seva Trust primarily conduct its welfare drives?',
    answer:
      'Our active school and community welfare programs serve rural villages and government primary schools across Chikkamagaluru. Connect with us by phone, WhatsApp, or email to coordinate support or visits.',
  },
];

export const LEGAL_POLICIES: Record<LegalPolicy['id'], LegalPolicy> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'Effective 2026',
    paragraphs: [
      'Chandana Seva Trust respects the privacy of every donor, volunteer, beneficiary, and website visitor. Information submitted through our contact or 80G receipt request forms—such as your name, email address, phone number, and optional PAN—is used solely to respond to inquiries, coordinate volunteer drives, and issue official contribution receipts.',
      'We never sell, rent, or trade donor or volunteer personal information to third parties. Financial details provided for statutory compliance are handled securely by Trust administration in accordance with Indian law.',
      'If you wish to update or remove your contact details from our communication records, please email Reach.chandanasevaTrust@gmail.com or call +91 97393 43808.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Use',
    updated: 'Effective 2026',
    paragraphs: [
      'This website serves as the official informational and donor-support portal for Chandana Seva Trust.',
      'All photographs, field videos, and program reports depict genuine community and school welfare activities conducted by the Trust. Unauthorized reproduction or commercial misuse of Trust branding, QR codes, or beneficiary media is prohibited.',
      'Voluntary contributions are directed toward educational aid, winter wear, nutrition kits, and humanitarian welfare initiatives aligned with the Trust’s mission.',
    ],
  },
  tax80g: {
    id: 'tax80g',
    title: '80G, 12A & Donation Refund Policy',
    updated: 'Effective 2026',
    paragraphs: [
      'Chandana Seva Trust maintains transparent banking through M/S. CHANDANA SEVA TRUST at ICICI Bank (UPI: MSCHANDANASEVATRUST.eazypay@icici). Donors seeking Section 80G tax deduction documentation should submit their UTR/transaction reference and PAN via the receipt request form or email Reach.chandanasevaTrust@gmail.com.',
      'Because voluntary charitable contributions are allocated promptly to school supply and relief drives, donations once processed are generally non-refundable. In case of an accidental duplicate transfer or technical error, please contact +91 97393 43808 within 7 days with your bank transaction reference for verification and resolution.',
    ],
  },
};
