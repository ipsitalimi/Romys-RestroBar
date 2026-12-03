export const MENU_SECTIONS = [
  {
    id: "brunch",
    title: "Brunch",
    note: "Until 12.30",
    items: [
      { id: "turkish-eggs", name: "Turkish Eggs", description: "Whipped yoghurt, chilli butter, warm sourdough", price: 480, tags: ["V"] },
      { id: "fig-labneh", name: "Fig & Labneh Toast", description: "Honey, za'atar, toasted walnut", price: 420, tags: ["V"] },
      { id: "shakshuka", name: "Shakshuka", description: "Baked eggs, sweet peppers, feta, coriander", price: 460, tags: ["V", "GF"] },
      { id: "brioche-french-toast", name: "Brioche French Toast", description: "Mascarpone, honeycomb, blood orange", price: 440, tags: ["V"] },
    ],
  },
  {
    id: "small-plates",
    title: "Small Plates",
    note: "To share",
    items: [
      { id: "courtyard-mezze", name: "Courtyard Mezze", description: "Hummus, muhammara, tzatziki, warm pita", price: 640, tags: ["V", "VG"] },
      { id: "grilled-halloumi", name: "Grilled Halloumi", description: "Watermelon, mint, pomegranate", price: 520, tags: ["V", "GF"] },
      { id: "burnt-aubergine", name: "Burnt Aubergine", description: "Tahini, date, pine nut", price: 560, tags: ["VG", "GF"] },
      { id: "whipped-feta", name: "Whipped Feta", description: "Roasted pepper, oregano, crisp flatbread", price: 480, tags: ["V"] },
    ],
  },
  {
    id: "mains",
    title: "Mains",
    note: "From 12.30",
    items: [
      { id: "charred-octopus", name: "Charred Octopus", description: "Smoked paprika, crushed potato, lemon", price: 780, tags: ["GF"] },
      { id: "lamb-kofta", name: "Lamb Kofta", description: "Sumac onions, tahini, flatbread", price: 720 },
      { id: "saffron-orzo", name: "Saffron Orzo", description: "Prawns, tomato, shaved fennel", price: 760 },
      { id: "whole-sea-bass", name: "Whole Sea Bass", description: "Fennel, citrus, olive oil", price: 1150, tags: ["GF"] },
      { id: "slow-lamb", name: "Slow Lamb Shoulder", description: "For two · oregano, lemon, roasted garlic", price: 1650, tags: ["GF", "For two"] },
    ],
  },
  {
    id: "bar",
    title: "From the Bar",
    note: "All day",
    items: [
      { id: "sage-tonic", name: "Sage & Tonic", description: "Garden sage, citrus, tonic, gin", price: 480 },
      { id: "bougainvillea-spritz", name: "Bougainvillea Spritz", description: "Hibiscus, rosé, soda", price: 520 },
      { id: "smoked-old-fashioned", name: "Smoked Old Fashioned", description: "Applewood smoke, bourbon, bitters", price: 640 },
      { id: "house-rose", name: "House Rosé", description: "Glass · chilled, dry, pale", price: 560 },
    ],
  },
  {
    id: "sweet",
    title: "Sweet Things",
    note: "Until close",
    items: [
      { id: "olive-oil-cake", name: "Olive Oil Cake", description: "Citrus, mascarpone, sea salt", price: 320, tags: ["V"] },
      { id: "pistachio-tiramisu", name: "Pistachio Tiramisu", description: "Mascarpone, espresso, orange zest", price: 380, tags: ["V"] },
      { id: "date-honey-tart", name: "Date & Honey Tart", description: "Black sesame, clotted cream", price: 340, tags: ["V"] },
    ],
  },
];

export const ALL_ITEMS = MENU_SECTIONS.flatMap((section) =>
  section.items.map((item) => ({ ...item, section: section.title }))
);

export const money = (n) => `₹${Number(n).toLocaleString("en-IN")}`;