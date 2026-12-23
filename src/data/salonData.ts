import { ServiceCategory, ReviewItem, AcademyCourse, MensGroomingCategory } from '../types';
import indianMensHaircut from '../assets/images/indian_mens_haircut_1797347186877.jpg';
import indianBeardGrooming from '../assets/images/indian_beard_grooming_1797347187150.jpg';
import indianMensFacial from '../assets/images/indian_mens_facial_1797347189714.jpg';
import indianGroomStyling from '../assets/images/indian_groom_styling_1797347190984.jpg';

export const SALON_INFO = {
  name: 'Makeover Place',
  fullName: 'Makeover Place Salon',
  tagline: 'Unisex Salon',
  description: 'Professional beauty salon offering expert hair services and relaxing spa treatments.',
  city: 'Shivalik City, Mohali',
  rating: 4.9,
  totalReviews: 222,
  reviewCount: '4.9/5 based on 222 Google Reviews',
  address: 'B, SCO 3, Gardenia, SBP Market, Opposite Mansa Devi Mandir, Sector 126, Shivalik City, Sahibzada Ajit Singh Nagar, Punjab – 140307',
  shortAddress: 'Sector 126, Shivalik City, Mohali',
  phone1: '+91 73409 39827',
  phoneRaw1: '+917340939827',
  whatsappNumber: '917340939827',
  instagramUrl: 'https://www.instagram.com/_makeover_place_/',
  instagramHandle: '@_makeover_place_',
  googleMapsUrl: 'https://www.google.com/maps/place/Makeover+Place/data=!4m2!3m1!1s0x0:0x233882d23a5e1c0d?sa=X&ved=1t:2428&ictx=111',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?cid=2537922229457263629&hl=en&z=16&output=embed',
  googleBusinessUrl: 'https://share.google/PenEigSYIdufocQO4',
  logoUrl: '/assets/aistudio/makeover_place_logo_1240dbf7.jpg',
  openingHours: {
    weekdays: '9:00 AM – 9:00 PM',
    weekend: '9:00 AM – 9:00 PM',
    schedule: [
      { day: 'Monday', hours: '9:00 AM – 9:00 PM' },
      { day: 'Tuesday', hours: '9:00 AM – 9:00 PM' },
      { day: 'Wednesday', hours: '9:00 AM – 9:00 PM' },
      { day: 'Thursday', hours: '9:00 AM – 9:00 PM' },
      { day: 'Friday', hours: '9:00 AM – 9:00 PM' },
      { day: 'Saturday', hours: '9:00 AM – 9:00 PM' },
      { day: 'Sunday', hours: '9:00 AM – 9:00 PM' }
    ]
  }
};

export const IMAGES = {
  heroModel: '/assets/images/hero_luxury_model_1794124237676.jpg',
  salonInterior: '/assets/images/salon_luxury_interior_1794124238247.jpg',
  academyTraining: '/assets/images/academy_hair_training_1794124238835.jpg',
  hairCare: '/assets/images/haircare_styling_service_1794124238255.jpg',
  skinCare: '/assets/images/skincare_facial_service_1794124240044.jpg',
  makeupBridal: '/assets/images/bridal_makeup_service_1794124241256.jpg',
  nailArt: '/assets/images/nail_art_service_1794124240955.jpg',
  bodySpa: '/assets/images/body_spa_service_1794124241558.jpg',
  products: '/assets/images/salon_products_bottles_1794124241291.jpg',
  hairBefore: '/assets/images/hair_trans_before_1794126496899.jpg',
  hairAfter: '/assets/images/hair_trans_after_1794126497867.jpg',
  skinBefore: '/assets/images/skin_trans_before_1794126497423.jpg',
  skinAfter: '/assets/images/skin_trans_after_1794126498155.jpg'
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'hair-care',
    title: 'HAIR CARE',
    subtitle: '& STYLING',
    iconName: 'Scissors',
    image: IMAGES.hairCare,
    description: 'Expert haircuts, creative styling, rejuvenating hair washes, Keratin, Smoothening, and global hair colour tailored to you.',
    popularServices: [
      { name: 'Signature Haircut & Blowout', price: '₹XXXX', duration: '45 mins', description: 'Personalized consultation, luxury hair wash, precision cut, and salon-finish blowout.', target: 'Unisex' },
      { name: 'Deep Rejuvenating Hair Spa & Scalp Detox', price: '₹XXXX', duration: '60 mins', description: 'Nourishing botanical hair bath, pressure point head massage, and hydration steam.', target: 'Unisex' },
      { name: 'Brazilian Keratin & Protein Infusion', price: '₹XXXX', duration: '120 mins', description: 'Eliminates frizz, locks in mirror shine, and restores dry damaged hair fibers.', target: 'Women' },
      { name: 'Global Hair Colour & Balayage Highlights', price: '₹XXXX', duration: '150 mins', description: 'Vibrant global tones and hand-painted dimensional highlights with bond protection.', target: 'Unisex' },
      { name: 'Men’s Luxury Fade & Beard Sculpting', price: '₹XXXX', duration: '35 mins', description: 'Precision razor fade, hot towel beard contouring, and aromatic beard oil finish.', target: 'Men' }
    ]
  },
  {
    id: 'skin-care',
    title: 'SKIN CARE',
    subtitle: '& FACIALS',
    iconName: 'Sparkles',
    image: IMAGES.skinCare,
    description: 'Clinical hydra-facials, organic glow peels, de-tan treatments, eyebrow shaping, and deep pore cleansing by senior aestheticians.',
    popularServices: [
      { name: '9-Step Medical Grade HydraFacial', price: '₹XXXX', duration: '60 mins', description: 'Vortex deep suction, glycolic peel, blackhead extraction, and hyaluronic infusion.', target: 'Unisex' },
      { name: 'O3+ Bridal Radiant Glow Facial', price: '₹XXXX', duration: '75 mins', description: 'Oxygenating brightening therapy with micro-dermabrasion and marine algae peel-off mask.', target: 'Women' },
      { name: 'Pure Gold 24K Anti-Aging Collagen Boost', price: '₹XXXX', duration: '80 mins', description: 'Firming massage with pure gold leaf serum, tightening elastin mask, and lymphatic drainage.', target: 'Unisex' },
      { name: 'Bio De-Tan & Vitamin C Skin Renewal', price: '₹XXXX', duration: '45 mins', description: 'Removes sun pigmentation and restores natural skin luminance and even tone.', target: 'Unisex' }
    ]
  },
  {
    id: 'makeup-bridal',
    title: 'MAKEUP',
    subtitle: '& BRIDAL',
    iconName: 'Wand2',
    image: IMAGES.makeupBridal,
    description: 'Bespoke bridal makeovers, high-definition airbrush artistry, cocktail glam, eyelash styling, and pre-bridal ritual experiences.',
    popularServices: [
      { name: 'Royal Indian Bridal Signature Package', price: '₹XXXX', duration: '180 mins', description: 'HD waterproof bridal makeup, jewelry & dupatta styling, hair ornamentation, and touch-up kit.', target: 'Women' },
      { name: 'Ultra HD Airbrush Bridal Glam', price: '₹XXXX', duration: '200 mins', description: 'Flawless 24-hour crease-proof airbrush base, 3D mink lashes, and luxury contouring.', target: 'Women' },
      { name: 'Engagement & Sagan Glam Look', price: '₹XXXX', duration: '90 mins', description: 'Radiant modern glam makeup with contemporary floral or textured hairstyling.', target: 'Women' },
      { name: 'Groom Luxury Styling & Grooming Ritual', price: '₹XXXX', duration: '90 mins', description: 'Skin prep facial, precision grooming, beard styling, hair setting, and matte camera finish.', target: 'Men' }
    ]
  },
  {
    id: 'nail-art',
    title: 'NAIL ART',
    subtitle: '& EXTENSIONS',
    iconName: 'Brush',
    image: IMAGES.nailArt,
    description: 'Long-lasting acrylic & gel nail extensions, chrome finishes, 3D charms, French tips, waxing, and luxury spa pedicures.',
    popularServices: [
      { name: 'Custom Gel Extensions with French Chrome Art', price: '₹XXXX', duration: '75 mins', description: 'Tip shaping, premium builder gel, mirror chrome finish, and cuticle care.', target: 'Women' },
      { name: 'Acrylic Nail Sculpting & 3D Stone Inlay', price: '₹XXXX', duration: '90 mins', description: 'Full set stiletto/almond sculpting with Swarovski crystal accents.', target: 'Women' },
      { name: 'Rose Petal Luxury Spa Manicure & Pedicure', price: '₹XXXX', duration: '60 mins', description: 'Dead Sea salt soak, exfoliating citrus scrub, paraffin mask, and relaxing foot massage.', target: 'Unisex' }
    ]
  },
  {
    id: 'body-spa',
    title: 'BODY SPA',
    subtitle: '& RELAXATION',
    iconName: 'Flower2',
    image: IMAGES.bodySpa,
    description: 'Tranquil full-body massages, aromatherapy stress relief, hot stone therapy, and herbal body polishing.',
    popularServices: [
      { name: 'Swedish Full Body Relaxation Therapy', price: '₹XXXX', duration: '60 mins', description: 'Long flowing strokes with warm botanical essential oils to soothe muscular tension.', target: 'Unisex' },
      { name: 'Deep Tissue Muscular Relief & Hot Towel Wrap', price: '₹XXXX', duration: '75 mins', description: 'Targeted deep pressure for chronic neck and back tightness with herbal balms.', target: 'Unisex' },
      { name: 'Aromatherapy Stress Melting Ritual', price: '₹XXXX', duration: '60 mins', description: 'Custom blend of lavender, bergamot, and sandalwood oils with gentle face & scalp massage.', target: 'Unisex' }
    ]
  },
  {
    id: 'salon-products',
    title: 'SALON GRADE',
    subtitle: 'PRODUCTS',
    iconName: 'FlaskConical',
    image: IMAGES.products,
    description: 'Curated retail line of salon-grade shampoos, hair serums, restorative keratin elixirs, and spa skincare.',
    popularServices: [
      { name: 'Makeover Place Argan & Keratin Restorative Shampoo', price: '₹XXXX', duration: '300ml bottle', description: 'Sulfate-free nourishing formula designed to maintain color vibrancy and silky texture.', target: 'Unisex' },
      { name: 'Gold Moroccan Treatment Elixir Hair Oil', price: '₹XXXX', duration: '100ml bottle', description: 'Lightweight non-greasy serum that seals split ends and imparts instant salon shine.', target: 'Unisex' },
      { name: 'Hydra-Infusion Overnight Peptide Face Mask', price: '₹XXXX', duration: '50ml jar', description: 'Intense dermal hydration with botanical squalane and multi-molecular hyaluronic acid.', target: 'Unisex' }
    ]
  }
];

export const GOOGLE_REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-bristol',
    name: 'Bristol Infra Mohali',
    reviewCount: 'Local Guide · 14 reviews · 42 photos',
    timeAgo: '2 months ago',
    text: 'Had an excellent experience at Makeover Place! Got my haircut and beard grooming done here, and I’m really happy with the service. Sonam Ma’am, the owner, is extremely polite, friendly, and professional, and she talks to customers very nicely. The salon has a very pleasant and welcoming environment, with excellent service and a strong focus on cleanliness and hygiene. The attention to detail and overall experience was really impressive. Definitely a great place for grooming. Highly recommended! 👌✨',
    stars: 5,
    highlight: 'Haircut, beard grooming, cleanliness & personal attention from Sonam Ma’am',
    hasOwnerReply: false
  },
  {
    id: 'rev-pihu',
    name: 'Itz Pihu (piya)',
    reviewCount: 'Verified Google Review',
    timeAgo: 'Google Review',
    text: 'It has always been a wonderful experience at Makeover Place. They give us Top notch service. I had taken almost all the hair services like keratine, Smoothening, Global. I must recommend to everyone. One of the best salon in kharar.',
    stars: 5,
    highlight: 'Top-notch keratin, smoothening & global hair colour services',
    hasOwnerReply: false
  },
  {
    id: 'rev-nitish',
    name: 'Dr. Nitish Sharma',
    reviewCount: 'Local Guide',
    timeAgo: 'a year ago',
    text: 'Amazing salon!!! From the moment I walk in, I’m always greeted with such warmth and professionalism. The staff is incredibly talented and always listens to what I want, ensuring I leave with exactly the look I had in mind. The atmosphere is relaxing and stylish, making it the perfect place to unwind while getting pampered. Whether it’s a haircut, color, or a spa treatment, I always leave feeling refreshed and confident.',
    stars: 5,
    highlight: 'Warmth, professionalism, attention to detail & relaxing atmosphere',
    hasOwnerReply: false
  },
  {
    id: 'rev-kavita',
    name: 'kavitaBajwa',
    reviewCount: 'Local Guide',
    timeAgo: 'Google Review',
    text: 'Got my hair Colour done from here. Perfect Red as per my choice. The staff, specially Ms. Sonam(Owner of the Salon), Inder bhaiya and another helper just made my day by getting me this beautiful hair colour. Got so many compliments for this beautiful colour. Got other services as well like Pedicure and Waxing. Preeti did a wonderful job in waxing. The guy who did my pedicure just astonished me by his amazing foot massage. Highly Highly Recommended for hair and skin care!!!!!',
    stars: 5,
    highlight: 'Hair colour, pedicure & waxing with attentive owner & staff',
    hasOwnerReply: false
  },
  {
    id: 'rev-neha',
    name: 'Neha khattra',
    reviewCount: 'Verified Google Review',
    timeAgo: '10 months ago',
    text: 'I usually don’t write reviews, but this one truly forced me to write because I’m so happy with the service. I got a haircut and hair spa today, and honestly it was such a good experience. The service was amazing, the results were great, and the staff—oh my God—so polite, friendly, and professional. I’m really thankful and completely satisfied. Highly recommend this salon!',
    stars: 5,
    highlight: 'Haircut and hair spa results with polite, professional staff',
    hasOwnerReply: false
  },
  {
    id: 'rev-harsimran',
    name: 'Harsimran Kaur',
    reviewCount: 'Verified Google Review',
    timeAgo: 'Google Review',
    text: 'I had amazing experience here, the staff is very attentive, friendly and professional. They listen and deliver exceptional services. Everything was done as told. The ambience is welcoming and tidy. One should totally visit for an overall amazing experience. Would absolutely recommend.',
    stars: 5,
    highlight: 'Attentive, friendly staff & tidy, welcoming ambience',
    hasOwnerReply: false
  },
  {
    id: 'rev-shalini',
    name: 'Shalini Parjapat',
    reviewCount: 'Verified Google Review',
    timeAgo: 'Google Review',
    text: 'They give me a very attractive perfect eyebrow shape, although my eyebrow shape was not good before & they correct it and attend me so well, the staff and the owner gives homely vibes... The environment is so soothing, calming and positive. I would love to visit to here in future.',
    stars: 5,
    highlight: 'Perfect eyebrow shaping & soothing, homely salon environment',
    hasOwnerReply: false
  },
  {
    id: 'rev-mcroops',
    name: 'Mc. Roops',
    reviewCount: 'Verified Google Review',
    timeAgo: 'Google Review',
    text: 'Place is a very well organised parlour with top-notch services specially for grooming and makeup. The staff is very polite and has knowledge of their job. I was treated very well on my first visit and happy with the ambience location and services. Would visit again and definitely recommend this place.',
    stars: 5,
    highlight: 'Well-organised salon with top-notch grooming & makeup services',
    hasOwnerReply: false
  },
  {
    id: 'rev-renu',
    name: 'Renu singh',
    reviewCount: 'Verified Google Review',
    timeAgo: 'Google Review',
    text: 'Today I have visited makeover place to pamper my self, their services are awesome. Staff is very cooperative. Miss Sonam is best in her way. She guided me to choose my hair colour. Must visit place for every one who wants to pamper their self. Thank you so much for such services, I\'ll visit again for sure.',
    stars: 5,
    highlight: 'Personal hair colour guidance from Miss Sonam & cooperative staff',
    hasOwnerReply: false
  }
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'hair-master',
    title: 'Professional Diploma in Hairdressing & Creative Styling',
    duration: '3 Months / 6 Months (Fast Track Available)',
    level: 'Beginner to Advanced',
    description: 'Master international cutting angles, color chemistry, balayage, keratin treatments, blowouts, and live client handling mentored by Ms. Sonam & senior salon stylists.',
    features: [
      'Comprehensive Hair Anatomy & Texture Theory',
      'Precision Scissors & Razor Cutting Techniques',
      'Global Color Formulations, Highlights & Balayage',
      'Advanced Keratin, Smoothening & Hair Treatments',
      'Daily Live Model Hands-on Practice Sessions',
      'Career Guidance & Salon Readiness Training'
    ],
    certification: 'Makeover Place Professional Hair Artist Certificate'
  },
  {
    id: 'skin-aesthetics',
    title: 'Advanced Clinical Aesthetics & Skin Care Specialist',
    duration: '2 Months',
    level: 'Intermediate to Master',
    description: 'Learn modern hydrafacials, galvanic therapy, chemical peeling, ultrasonic extraction, anti-aging collagen therapy, and professional hygiene protocols.',
    features: [
      'Dermatological Skin Typing & Condition Diagnosis',
      'Machine Handling: HydraFacial, High Frequency & Galvanic',
      'De-Tan, Deep Cleansing & Advanced Facial Massages',
      'Client Safety, Sterilization & Salon Hygiene Standards',
      'Client Consultation & Home Care Regimen Design'
    ],
    certification: 'Certified Skin Aesthetician Training'
  },
  {
    id: 'bridal-makeup',
    title: 'Master Bridal, HD & Editorial Makeup Artistry',
    duration: '2 Months',
    level: 'Comprehensive',
    description: 'From classic Indian bridal splendor to editorial high-fashion and airbrush finishes. Master color theory, face sculpting, and traditional draping.',
    features: [
      'Skin Prep, Color Correction & Flawless Base Foundation',
      'Smokey Eyes, Cut Crease, Kohl & 3D Lash Application',
      'Full Bridal Dupatta Draping & Traditional Jewelry Setting',
      'Airbrush Makeup System & Waterproof Durability',
      'Portfolio Photoshoot with Professional Studio Lighting'
    ],
    certification: 'Master Bridal Makeup & Hairstyling Certificate'
  },
  {
    id: 'unisex-cosmetology',
    title: 'Complete Unisex Cosmetology & Salon Management',
    duration: '1 Year Full Professional Program',
    level: 'All-in-One Professional Program',
    description: 'The ultimate qualification combining Hair, Skin, Makeup, Nails, and Salon Business Operations for aspiring salon owners and stylists.',
    features: [
      'Covers Hair, Skin, Bridal, Nails, and Men’s Grooming',
      'Inventory, Pricing, Client Retention & Salon Hospitality',
      'Hands-On Salon Floor Practice at Makeover Place, Mohali',
      'Start-Your-Own-Salon Guidance & Mentorship'
    ],
    certification: 'Grand Master Cosmetology & Salon Leadership Certificate'
  }
];

export const STATS = [
  { value: '4.9★', label: 'Google Rating', icon: 'Users' },
  { value: '222+', label: 'Google Reviews', icon: 'Scissors' },
  { value: '2000+', label: 'Successful Makeovers', icon: 'Sparkles' },
  { value: '5+', label: 'Years of Experience', icon: 'Crown' },
  { value: '100%', label: 'Client Satisfaction', icon: 'ShieldCheck' }
];

export const HIGHLIGHTS = [
  { icon: 'Gem', title: 'PREMIUM', subtitle: 'QUALITY PRODUCTS' },
  { icon: 'Scissors', title: 'EXPERT', subtitle: 'PROFESSIONALS' },
  { icon: 'ShieldCheck', title: 'HYGIENE', subtitle: '& SAFETY' },
  { icon: 'GraduationCap', title: '4.9★ RATED', subtitle: 'UNISEX SALON' },
  { icon: 'Heart', title: '222+', subtitle: 'GOOGLE REVIEWS' }
];

export const MENS_GROOMING_DATA: MensGroomingCategory[] = [
  {
    id: 'mens-hair',
    label: 'Haircuts & Hair Care',
    title: 'Precision Haircuts, Colour & Hair Treatments',
    subtitle: 'Tailored cuts, grey blending & keratin smoothing',
    description:
      'From crisp skin fades and classic executive cuts to frizz-control keratin and natural hair colour crafted for Indian hair textures.',
    image: indianMensHaircut,
    imageAlt: 'Indian man receiving a precision haircut and blowout styling at Makeover Place Salon',
    services: [
      {
        id: 'mens-precision-fade',
        name: 'Precision Fade & Signature Haircut',
        price: '₹XXXX',
        duration: '35 mins',
        description: 'Skin fade, taper, or scissor-layered cut tailored to your face structure with wash & styling.',
        bookingCategoryId: 'hair-care'
      },
      {
        id: 'mens-exec-cut-spa',
        name: 'Executive Haircut, Wash & Head Massage',
        price: '₹XXXX',
        duration: '45 mins',
        description: 'Detailed consultation, refreshing shampoo wash, tension-relieving scalp massage, and blow-dry finish.',
        bookingCategoryId: 'hair-care'
      },
      {
        id: 'mens-colour-grey',
        name: 'Men’s Hair Colour & Grey Blending',
        price: '₹XXXX',
        duration: '60 mins',
        description: 'Ammonia-free global colour, subtle dimension, or natural grey coverage with shine protection.',
        bookingCategoryId: 'hair-care'
      },
      {
        id: 'mens-keratin-smooth',
        name: 'Men’s Keratin & Frizz-Control Smoothening',
        price: '₹XXXX',
        duration: '120 mins',
        description: 'Tames coarse waves and humidity frizz for soft, manageable, salon-styled hair every day.',
        bookingCategoryId: 'hair-care'
      }
    ]
  },
  {
    id: 'mens-beard',
    label: 'Beard & Shave',
    title: 'Beard Sculpting & Hot Towel Shave Craft',
    subtitle: 'Sharp razor contours, beard spa & tinting',
    description:
      'Clean cheek and neckline symmetry, hot-towel straight-razor shaves, and conditioning beard care for a polished finish.',
    image: indianBeardGrooming,
    imageAlt: 'Indian man getting precision beard contouring and hot towel grooming at Makeover Place Salon',
    services: [
      {
        id: 'mens-beard-sculpt',
        name: 'Signature Beard Sculpting & Razor Line-Up',
        price: '₹XXXX',
        duration: '25 mins',
        description: 'Precision clipper grading, crisp straight-razor jawline finish, and aromatic beard oil conditioning.',
        bookingCategoryId: 'hair-care'
      },
      {
        id: 'mens-royal-shave',
        name: 'Hot Towel Royal Shave & Beard Spa',
        price: '₹XXXX',
        duration: '35 mins',
        description: 'Warm eucalyptus steam towel wrap, rich soothing lather shave, cold towel seal, and hydrating serum.',
        bookingCategoryId: 'hair-care'
      },
      {
        id: 'mens-beard-colour',
        name: 'Natural Beard Colour & Patch Blending',
        price: '₹XXXX',
        duration: '30 mins',
        description: 'Even, natural-looking beard tint that blends grey patches seamlessly without staining skin.',
        bookingCategoryId: 'hair-care'
      },
      {
        id: 'mens-cut-beard-duo',
        name: 'Haircut + Beard Sculpting Signature Duo',
        price: '₹XXXX',
        duration: '55 mins',
        description: 'Complete haircut, hair wash, blow-dry styling, and precision beard trim in one session.',
        bookingCategoryId: 'hair-care'
      }
    ]
  },
  {
    id: 'mens-skin',
    label: 'Skin, Facial & Care',
    title: 'De-Tan, Clinical Facials & Hand/Foot Care',
    subtitle: 'Deep pore cleansing, tan removal & grooming essentials',
    description:
      'Targeted skincare built to remove sun tan, clear congested pores, tidy brows, and keep hands and feet impeccably groomed.',
    image: indianMensFacial,
    imageAlt: 'Indian man relaxing during a facial and de-tan skincare treatment at Makeover Place Salon',
    services: [
      {
        id: 'mens-charcoal-detan',
        name: 'Charcoal & Vitamin C De-Tan Cleanup',
        price: '₹XXXX',
        duration: '40 mins',
        description: 'Removes sun tan, dust buildup, and dullness while brightening uneven skin tone.',
        bookingCategoryId: 'skin-care'
      },
      {
        id: 'mens-hydra-facial',
        name: 'Men’s Deep Pore Hydra-Cleanse Facial',
        price: '₹XXXX',
        duration: '60 mins',
        description: 'Ultrasonic exfoliation, painless blackhead extraction, cooling mask, and neck & shoulder massage.',
        bookingCategoryId: 'skin-care'
      },
      {
        id: 'mens-brows-detail',
        name: 'Eyebrow Shaping & Face Detailing',
        price: '₹XXXX',
        duration: '15 mins',
        description: 'Clean, masculine brow tidying and upper-cheek/ear grooming for a sharp, well-kept appearance.',
        bookingCategoryId: 'skin-care'
      },
      {
        id: 'mens-mani-pedi',
        name: 'Men’s Spa Manicure & Pedicure',
        price: '₹XXXX',
        duration: '50 mins',
        description: 'Nail trimming, cuticle care, heel smoothening, citrus scrub, and relaxing foot massage.',
        bookingCategoryId: 'nail-art'
      }
    ]
  },
  {
    id: 'mens-groom',
    label: 'Groom & Spa Rituals',
    title: 'Groom Makeovers & Stress-Relief Body Spa',
    subtitle: 'Wedding-ready styling & deep relaxation therapies',
    description:
      'Comprehensive pre-wedding groom packages and restorative body massages designed to help you look sharp and feel recharged.',
    image: indianGroomStyling,
    imageAlt: 'Indian groom receiving luxury hair and beard styling before his wedding at Makeover Place Salon',
    services: [
      {
        id: 'mens-royal-groom',
        name: 'Royal Groom Makeover Ritual',
        price: '₹XXXX',
        duration: '120 mins',
        description: 'Glow facial, designer haircut, beard sculpting, hair setting, and camera-ready matte grooming finish.',
        bookingCategoryId: 'makeup-bridal'
      },
      {
        id: 'mens-body-spa',
        name: 'Men’s Deep Tissue & Stress-Relief Massage',
        price: '₹XXXX',
        duration: '60 mins',
        description: 'Targeted muscle-release massage using warm herbal oils for back, neck, and shoulder recovery.',
        bookingCategoryId: 'body-spa'
      },
      {
        id: 'mens-head-shoulder-spa',
        name: 'Invigorating Head, Neck & Back Spa',
        price: '₹XXXX',
        duration: '45 mins',
        description: 'Botanical scalp oil therapy with hot towel compress and upper-back pressure point relief.',
        bookingCategoryId: 'body-spa'
      },
      {
        id: 'mens-monthly-combo',
        name: 'Complete Men’s Grooming Combo',
        price: '₹XXXX',
        duration: '75 mins',
        description: 'Precision haircut, beard line-up, de-tan facial cleanup, and invigorating hair wash & blow-dry.',
        bookingCategoryId: 'hair-care'
      }
    ]
  }
];

