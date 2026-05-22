// Swap these with your own photos when you have them.
// Drop a file in /public and reference it like "/hero.jpg".
export const photos = {
  hero: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=2000&q=80&auto=format&fit=crop",
  story: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=1400&q=80&auto=format&fit=crop",
  visit: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1400&q=80&auto=format&fit=crop",
};

export const brand = {
  name: "ABC Charcoal Shawarma",
  telugu: "ఆ బొగ్గులో చికెన్ శవర్మ",
  teluguRoman: "Aa Boggulō Chicken Shawarma",
  tagline: "Charcoal-grilled. Hand-rolled. Sainikpuri's own.",
  oneLiner:
    "A women-owned shawarma kitchen in Sainikpuri, slow-grilling marinated chicken over real charcoal — the way smoke is meant to taste.",
  phone: "+91 90002 41014",
  phoneDisplay: "090002 41014",
  whatsapp: "https://wa.me/919000241014",
  address: {
    line1: "H.No 37, 18/25/1, Defence Colony Rd",
    line2: "Opp. KOI & CO, SGKS United Residency",
    line3: "Hill Top Colony, Sainikpuri, Secunderabad",
    line4: "Telangana 500094",
  },
  mapsUrl: "https://maps.app.goo.gl/?q=ABC+Charcoal+Shawarma+Sainikpuri",
  hours: [
    { day: "Mon – Sun", time: "2:00 pm – late" },
  ],
  rating: 4.5,
  reviewCount: 264,
  modes: ["Dine-in", "Drive-through", "Take-away", "Delivery"],
  instagram: "#",
  swiggy: "#",
  zomato: "#",
};

export const menu: {
  category: string;
  items: { name: string; description?: string; tag?: string }[];
}[] = [
  {
    category: "Signature Charcoal",
    items: [
      {
        name: "Charcoal Chicken Shawarma",
        description:
          "House-marinated chicken, slow-turned over charcoal until edges crisp and centres stay tender. Wrapped with garlic mayo, pickles and slaw.",
        tag: "Most loved",
      },
      {
        name: "Egg Chicken Charcoal Shawarma",
        description:
          "The signature, finished with a hot tawa-folded egg blanket and a dusting of charcoal salt.",
      },
      {
        name: "Paneer Charcoal Shawarma",
        description:
          "Charcoal-grilled paneer, smoked yoghurt, pickled onion, mint.",
      },
    ],
  },
  {
    category: "Peri Peri",
    items: [
      {
        name: "Peri Peri Chicken Shawarma",
        description: "Slow-charred bird, our own peri rub, lime.",
      },
      {
        name: "Peri Peri Paneer Shawarma",
        description: "For the heat-seekers without the chicken.",
      },
    ],
  },
  {
    category: "Mornings",
    items: [
      {
        name: "Breakfast Burrito",
        description:
          "Egg, charcoal chicken, melted cheese, charred peppers. Opens 2pm — sometimes.",
      },
    ],
  },
];

export const reviews = [
  {
    quote:
      "Extremely busy. I've had shawarma from here twice; it's excellent and reasonably priced. I personally prefer the smoky charcoal shawarma. Definitely worth trying.",
    author: "Jeffin John",
    meta: "Local Guide · 50 photos",
  },
  {
    quote:
      "ABC is a winner in charcoal shawarma. Right in front, the chef carefully makes a variety of shawarmas.",
    author: "Kiran Vardhan",
    meta: "Local Guide · 676 photos",
  },
  {
    quote: "Food is very tasty with smokey flavor.",
    author: "Diner",
    meta: "Google review",
  },
];

export const marqueeWords = [
  "Charcoal-grilled",
  "Women-owned",
  "4.5★ · 264 reviews",
  "Sainikpuri, Secunderabad",
  "Hand-rolled daily",
  "ఆ బొగ్గులో చికెన్ శవర్మ",
  "Dine-in · Drive-through · Take-away",
];
