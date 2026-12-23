export interface ChaiItem {
  id: string;
  name: string;
  hindiName: string;
  tagline: string;
  description: string;
  priceInr: number;
  serving: string;
  spiceLevel: "Gentle" | "Balanced" | "Bold";
  image: string;
  imageAlt: string;
  notes: string[];
}

export interface IngredientItem {
  id: string;
  name: string;
  origin: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ExperienceMoment {
  id: string;
  title: string;
  timeOfDay: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  quote: string;
  favoriteChai: string;
  image?: string;
}

export const HERO_IMAGES = {
  main: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1200&q=85",
  secondary:
    "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=900&q=85",
};

export const STORY_IMAGES = {
  kettlePour:
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1100&q=85",
  teaLeaves:
    "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=900&q=85",
};

export const CHAI_COLLECTION: ChaiItem[] = [
  {
    id: "masala-chai",
    name: "Masala Chai",
    hindiName: "मसाला चाय",
    tagline: "The timeless Indian classic",
    description:
      "Full-bodied Assam CTC simmered slowly with freshly pounded green cardamom, ginger, cinnamon bark, and whole cloves.",
    priceInr: 60,
    serving: "150 ml • Clay Kulhad",
    spiceLevel: "Bold",
    image:
      "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Steaming cup of authentic Indian Masala Chai with whole spices",
    notes: ["Cardamom", "Cinnamon", "Clove"],
  },
  {
    id: "adrak-chai",
    name: "Adrak Chai",
    hindiName: "अदरक चाय",
    tagline: "Warming crushed ginger",
    description:
      "Heirloom ginger root crushed in a brass mortar and steeped into brisk black tea and rich farm milk for a crisp, comforting finish.",
    priceInr: 50,
    serving: "150 ml • Glass",
    spiceLevel: "Bold",
    image:
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fresh ginger tea brewed with milk and tea leaves",
    notes: ["Fresh Ginger", "Assam CTC", "Jaggery Option"],
  },
  {
    id: "elaichi-chai",
    name: "Elaichi Chai",
    hindiName: "इलायची चाय",
    tagline: "Fragrant & velvety",
    description:
      "Aromatic Malabar green cardamom pods gently cracked and boiled with creamy milk, yielding a floral, soothing cup.",
    priceInr: 55,
    serving: "150 ml • Porcelain",
    spiceLevel: "Gentle",
    image:
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Aromatic cardamom tea in a warm ceramic cup",
    notes: ["Green Cardamom", "Velvety Milk", "Floral"],
  },
  {
    id: "kulhad-chai",
    name: "Kulhad Chai",
    hindiName: "कुल्हड़ चाय",
    tagline: "Earthy & nostalgic",
    description:
      "Slow-brewed house chai poured piping hot into hand-fired terracotta kulhads, infusing every sip with the unmistakable scent of wet earth.",
    priceInr: 70,
    serving: "180 ml • Fired Terracotta",
    spiceLevel: "Balanced",
    image:
      "https://images.unsplash.com/photo-1619096252214-ef06c45683e3?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Traditional Indian Kulhad Chai served in a terracotta clay cup",
    notes: ["Earthy Aroma", "Slow Simmered", "Terracotta"],
  },
  {
    id: "cutting-chai",
    name: "Cutting Chai",
    hindiName: "कटिंग चाय",
    tagline: "Mumbai's brisk ritual",
    description:
      "Strong, unapologetically bold half-glass brew inspired by Mumbai's street corners — brisk, sweet, and built to spark conversation.",
    priceInr: 35,
    serving: "90 ml • Fluted Glass",
    spiceLevel: "Balanced",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Strong Indian cutting chai served in a classic glass",
    notes: ["Extra Brisk", "Caramelized Sugar", "Street Style"],
  },
  {
    id: "special-house-chai",
    name: "Special House Chai",
    hindiName: "स्पेशल हाउस चाय",
    tagline: "Our signature saffron & spice blend",
    description:
      "Our prized family recipe: second-flush Assam leaves, Kashmiri saffron strands, crushed nutmeg, and slow-reduced milk.",
    priceInr: 95,
    serving: "180 ml • Brass-Rimmed Cup",
    spiceLevel: "Balanced",
    image:
      "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Premium house special chai garnished with saffron and spices",
    notes: ["Kashmiri Saffron", "Nutmeg", "Slow Reduced"],
  },
];

export const INGREDIENTS: IngredientItem[] = [
  {
    id: "tea-leaves",
    name: "Fresh Assam Tea Leaves",
    origin: "Upper Assam, India",
    role: "The Malty Backbone",
    description:
      "Single-origin second-flush Assam CTC leaves prized for their deep amber liquor and brisk, malty character that stands up to rich milk.",
    image:
      "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Fresh dark tea leaves in a wooden scoop",
  },
  {
    id: "ginger",
    name: "Crushed Ginger",
    origin: "Wayanad, Kerala",
    role: "The Fiery Heart",
    description:
      "Young, fibrous ginger roots pounded fresh before every batch — never powdered — releasing bright, peppery warmth.",
    image:
      "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Fresh whole ginger roots",
  },
  {
    id: "cardamom",
    name: "Green Cardamom",
    origin: "Idukki Hills",
    role: "The Queen of Spices",
    description:
      "Hand-picked emerald pods lightly cracked to release sweet, eucalyptus-like essential oils into the simmering milk.",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Aromatic green cardamom pods and Indian spices",
  },
  {
    id: "cinnamon",
    name: "Ceylon Cinnamon",
    origin: "Southern Spice Gardens",
    role: "Woody Sweetness",
    description:
      "Delicate, paper-thin quills of true cinnamon that lend natural warmth and subtle sweetness without overpowering the tea.",
    image:
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Whole cinnamon sticks",
  },
  {
    id: "cloves",
    name: "Whole Cloves",
    origin: "Tamil Nadu",
    role: "Deep Aromatic Finish",
    description:
      "Sun-dried flower buds used sparingly to anchor the blend with a rich, lingering warmth.",
    image:
      "https://images.unsplash.com/photo-1599909533681-74074d1b1d6d?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Whole dried cloves and spices",
  },
  {
    id: "milk",
    name: "Farm-Fresh Milk",
    origin: "Local Dairy Cooperatives",
    role: "Creamy Body",
    description:
      "Unblended, full-cream milk delivered each morning and simmered until it reaches a silky, caramelized richness.",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Fresh milk poured into a glass pitcher",
  },
];

export const EXPERIENCE_MOMENTS: ExperienceMoment[] = [
  {
    id: "morning-chai",
    title: "Morning Chai",
    timeOfDay: "06:30 AM",
    description:
      "Before the city wakes, the first kettle whistles. A quiet moment with a newspaper, warm sunlight, and brisk Adrak Chai.",
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Warm morning cup of tea in soft sunlight",
  },
  {
    id: "rainy-day",
    title: "Rainy-Day Chai",
    timeOfDay: "MONSOON",
    description:
      "When the monsoon clouds roll in and rain drums on the tin roof, nothing anchors the soul like a steaming Kulhad Chai.",
    image:
      "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Raindrops on window with cozy atmosphere",
  },
  {
    id: "conversations",
    title: "Conversations Over Chai",
    timeOfDay: "ANYTIME",
    description:
      "From college debates to old friends catching up, the tea stall has always been India's true living room.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Friends laughing and sharing warm moments together",
  },
  {
    id: "evening-break",
    title: "Evening Chai Breaks",
    timeOfDay: "05:00 PM",
    description:
      "The golden hour pause. Step away from the desk, breathe in the cardamom steam, and reset for the evening.",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Pouring hot tea during golden evening light",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Aarav Mehta",
    city: "Mumbai",
    quote:
      "Their Cutting Chai took me straight back to my college days near Churchgate — strong, balanced, and never overly sweet.",
    favoriteChai: "Cutting Chai",
  },
  {
    id: "t2",
    name: "Nandini Rao",
    city: "Bengaluru",
    quote:
      "You can actually taste the freshly pounded ginger and real cardamom. No syrups, no shortcuts — just honest chai.",
    favoriteChai: "Adrak Chai",
  },
  {
    id: "t3",
    name: "Kabir Singhania",
    city: "New Delhi",
    quote:
      "The Kulhad Chai has that unmistakable earthy aroma the moment it hits the clay. It's my mandatory evening ritual now.",
    favoriteChai: "Kulhad Chai",
  },
];
