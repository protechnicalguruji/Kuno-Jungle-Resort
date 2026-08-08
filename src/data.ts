import { Accommodation, SafariPackage, RecentSighting, GuestReview } from "./types";

// Import custom generated images dynamically or refer to them with direct strings
export const IMAGES = {
  heroCheetah: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80",
  luxuryVilla: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
  safariJeep: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
  bonfireDining: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
  
  // High-end Unsplash backups to enrich sections
  tigerSighting: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80",
  leopardSighting: "https://images.unsplash.com/photo-1602491453979-02654b527221?auto=format&fit=crop&w=1200&q=80",
  luxurySpa: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  riverWilderness: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80",
  forestMorning: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
  luxTentDetail: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80"
};

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: "woodland-pavilion",
    name: "Cheetah Woodland Pavilion",
    tagline: "Panoramic forest vistas & ultra-private infinity pool",
    description: "An architectural masterpiece raised on hardwood stilts. This pavilion offers grand floor-to-ceiling glass doors opening onto an expansive timber deck. Styled with locally woven textures, bespoke teak and iron furniture, and a stunning indoor-outdoor luxury copper bathroom.",
    size: "145 sq.m / 1,560 sq.ft",
    capacity: "2 Adults (King Bed)",
    view: "Sunset view over grasslands and Palpur River-basin",
    amenities: [
      "Private Heated Plunge Pool",
      "Bespoke Copper Bathtub",
      "Personalized 24/7 Lodge Butler",
      "Fully Stoked Curated Local Bar",
      "Luxury Binoculars for Deck Viewing",
      "Premium organic linens & bath menu",
      "Complimentary high-end camera body lease"
    ],
    pricePerNight: 850,
    image: IMAGES.luxuryVilla,
    featured: true
  },
  {
    id: "royal-shikar-suite",
    name: "Royal Shikar Tented Suite",
    tagline: "The essence of Taj-inspired Indian safari heritage",
    description: "Evoking the glamorous royal camping eras of Rajasthan and Central India. Double-canopied canvas vaults shelter a spectacularly designed master bedroom, a private study corner, polished leather loungers, and handpicked brass artwork celebrating our native Indian fauna.",
    size: "128 sq.m / 1,380 sq.ft",
    capacity: "2 Adults + 1 Child",
    view: "Dense Sal forest canopy, frequented by spotted deer and chirping hornbills",
    amenities: [
      "Private outdoor massage pavilion",
      "Vintage freestanding metal tub",
      "Dedicated Naturalist-on-call",
      "Spiced Chai & Single Malt bar setup",
      "Curated books collection of Central India",
      "Artisanal luxury hand-carved furniture"
    ],
    pricePerNight: 720,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "canopy-canopy-villa",
    name: "Teak Canopy Tree Villa",
    tagline: "Elevated high above the forest floor among ancient tree trunks",
    description: "Suspended amidst branches of hundred-year-old Teak trees. A structural wonder blending seamlessly with the natural architecture of the Kuno forests. Reached by a secure private suspension gangway, offering the most intimate and secretive canopy living experience.",
    size: "110 sq.m / 1,180 sq.ft",
    capacity: "2 Adults (King Bed)",
    view: "Sweeping 360-degree Kuno National Park panoramic bird's-eye views",
    amenities: [
      "Retractable starry-sky roof glass pane",
      "Private cantilevered hammock deck",
      "Private telescope & star-atlas map",
      "Espresso & cold-brew bar",
      "Luxury rainforest shower head",
      "Warm aromatic mist diffusers"
    ],
    pricePerNight: 980,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    featured: false
  }
];

export const SAFARI_PACKAGES: SafariPackage[] = [
  {
    id: "photographic-adventure",
    name: "The Grand Cheetah & Tiger Safari",
    duration: "4 Days / 3 Nights",
    tagline: "Designed for discerning wildlife photographers and purists",
    description: "A private, high-intensive safari program structured around peak lighting and tracking. Take advantage of custom open-topped Land Cruisers, accompany an expert national geographic level naturalist, and enjoy packed gourmet bush-lunches at designated scenic riverbanks.",
    highlights: [
      "Cheetah reintroduction tracking with specialized VHF receiver tech guidance",
      "Exclusive zones access in Kuno National Park with veteran trackers",
      "Photographic review and editing guidance evening sessions",
      "Bespoke high-end camera equipment lease options"
    ],
    pricePerPerson: 1250,
    includes: [
      "Private luxury 4x4 Jeep with dedicated driver & expert naturalist",
      "3 Kuno National Park entry passes per person",
      "All meals including premium champagne bush picnic setup",
      "Bespoke post-safari fireside cocktails"
    ],
    image: IMAGES.safariJeep
  },
  {
    id: "kuno-soul-journey",
    name: "Kuno Soul & Tribal Wilderness Escape",
    duration: "3 Days / 2 Nights",
    tagline: "A masterclass combining luxury living, wildlife, and local heritage",
    description: "Step deeper into the cultural tapestry of Madhya Pradesh. Aside from traditional wildlife game-viewing, this package introduces you to the Saharia tribal craft communities, pristine riverside walks along the Kuno River, and stargazing sessions on remote ancient plateaus.",
    highlights: [
      "Guided wilderness trek along the pristine rocky Kuno River-bed",
      "Saharia village craft exchange & authentic charcoal culinary showcase",
      "High-power celestial stargazing with native stellar folklore",
      "Daily healing-spa session tailored to muscle recovery post safari"
    ],
    pricePerPerson: 950,
    includes: [
      "All transfers, expert naturalist guides, and field hosts",
      "2 Luxury game drives + 1 river walking expedition",
      "Full board curated tribal dining & private deck barbecue",
      "One complimentary wellness-spa treatment per guest"
    ],
    image: IMAGES.bonfireDining
  }
];

export const RECENT_SIGHTINGS: RecentSighting[] = [
  {
    id: "sight-1",
    species: "Cheetah (Pavan & Asha family)",
    location: "Kuno Grassland Zone B",
    time: "07:15 AM",
    date: "June 12, 2026",
    reporter: "Naturalist Devashish",
    confidence: "Confirmed",
    notes: "Spotted the beautiful breeding pair lounging on an elevated grassy knoll, scanning for chital. Outstanding photography opportunities from our custom jeep."
  },
  {
    id: "sight-2",
    species: "Royal Bengal Tiger",
    location: "Palpur River Crossing",
    time: "06:30 PM",
    date: "June 11, 2026",
    reporter: "Tracker Kalyan",
    confidence: "Confirmed",
    notes: "A majestic solitary male tiger emerged to drink at the river bends, casting a beautiful sunset puddle reflection. The tiger appeared calm and nested for 15 minutes."
  },
  {
    id: "sight-3",
    species: "Indian Leopard",
    location: "Rocky Ridge Overlook",
    time: "10:45 AM",
    date: "June 11, 2026",
    reporter: "Naturalist Preeti",
    confidence: "Likely",
    notes: "Fleeting but stunning visual of a large leopard resting high up on a dry teak branch. Spotted first via alarm calls of Hanuman langurs."
  },
  {
    id: "sight-4",
    species: "Four-horned Antelope (Chousingha)",
    location: "Dry Scrublands near Buffer",
    time: "08:10 AM",
    date: "June 10, 2026",
    reporter: "naturalist Devashish",
    confidence: "Confirmed",
    notes: "Two individuals observed foraging near a hidden woodland watering hole. Very rare, alert species."
  }
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    guestName: "Lady Sarah Harrington",
    location: "London, UK",
    reviewText: "An absolute dream. The level of luxury rivals the absolute best Aman properties globally, but the soul of dry central indian woodlands is placed beautifully center. Seeing the reintroduced cheetahs leaping gracefully in Kuno's golden grasslands is a memory my family will pass down for generations.",
    rating: 5,
    stayType: "Cheetah Woodland Pavilion",
    stayDate: "May 2026"
  },
  {
    id: "rev-2",
    guestName: "Ananya & Rohan Kulkarni",
    location: "Mumbai, India",
    reviewText: "We have stayed at Taj and Oberoi safari lodges, but Kuno Jungle Resort offers unparalleled peace, wildness, and bespoke naturalists who are true conservation leaders. Special thanks to Devashish who explained cheetah social groupings so beautifully.",
    rating: 5,
    stayType: "Royal Shikar Tented Suite",
    stayDate: "April 2026"
  },
  {
    id: "rev-3",
    guestName: "Marcus Vance",
    location: "New York City, USA",
    reviewText: "The food is a gastronomic journey of local grains and organic farm produce. Dining under hanging lanterns around the cracking bonfire feeling the nocturnal woodland breeze hum was pure poetry. A pristine, beautiful resort architecture.",
    rating: 5,
    stayType: "Teak Canopy Tree Villa",
    stayDate: "March 2026"
  }
];

export const RESORT_STATS = {
  guests: "4,200+",
  safaris: "1,500+",
  sightings: "98% Index",
  years: "12 Years"
};

export const FAQ_ITEMS = [
  {
    question: "When is Kuno National Park open for safaris?",
    answer: "Kuno National Park remains open for wildlife game safaris from October 16th to June 30th every year. The park is closed during the peak monsoon season (July to early October) to allow road regeneration and undisturbed wildlife breeding cycles. The Kuno Jungle Resort itself remains open year-round for guests seeking serene woodland seclusion."
  },
  {
    question: "How safe are the cheetah trackings and safaris?",
    answer: "We maintain 100% strict adherence to the government forestry directives. Our custom 4x4 open-topped Land Cruisers are designed for secure photography and are driven by veterans with decades of forest experience. Trackers and Naturalists keep a safe respectful distance to ensure wild cheetahs are never stressed."
  },
  {
    question: "How do we reach Kuno Jungle Resort?",
    answer: "The closest commercial airport is Gwalior Airport (GWL), roughly a 3.5-hour picturesque drive through central rural plateaus. Alternatively, Kota Junction and Jhansi Junction provide robust luxury rail connectivity. We operate highly comfortable, premium chauffeured AWD transfers in luxury SUVs complete with organic refreshments."
  },
  {
    question: "What conservation initiatives does the resort fund?",
    answer: "In partnership with the local forest community, we allocate 5% of all booking revenues to local Saharia tribal livelihood restoration, local forest-guard training support, and water conservation structures across non-tourism buffer zones of the river Palpur."
  }
];
