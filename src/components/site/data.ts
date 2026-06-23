import kerala from "@/assets/dest-kerala.jpg";
import rajasthan from "@/assets/dest-rajasthan.jpg";
import goa from "@/assets/dest-goa.jpg";
import ladakh from "@/assets/dest-ladakh.jpg";
import varanasi from "@/assets/dest-varanasi.jpg";
import andaman from "@/assets/dest-andaman.jpg";
import fleetErtiga from "@/assets/fleet-ertiga.jpg";
import fleetInnova from "@/assets/fleet-innova.jpg";
import fleetBus from "@/assets/fleet-bus.jpg";

export type Destination = {
  slug: string;
  name: string;
  tag: string;
  img: string;
  days: string;
  price: string;
  desc: string;
  about: string;
  bestTime: string;
  highlights: string[];
  gallery: string[];
};

export const destinations: Destination[] = [
  {
    slug: "kerala", name: "Kerala", tag: "Backwaters", img: kerala, days: "6 Days", price: "₹18,999",
    desc: "Glide through emerald backwaters on a traditional houseboat, sip cardamom tea in misty Munnar hills.",
    about: "Kerala — God's Own Country — is a lush sliver of coast where coconut palms lean over still backwaters, tea estates roll across blue-green hills, and Ayurveda has been practised for centuries. Slow down, breathe deep and let the rhythm of the south take over.",
    bestTime: "September to March",
    highlights: [
      "Overnight houseboat cruise through Alleppey backwaters",
      "Sunrise tea-tasting in Munnar's high-grown estates",
      "Spice plantation walk and Periyar wildlife safari",
      "Kathakali performance and traditional Ayurveda spa",
      "Beach evenings at Kovalam and Varkala cliffs",
    ],
    gallery: [kerala, varanasi, goa],
  },
  {
    slug: "rajasthan", name: "Rajasthan", tag: "Royal Heritage", img: rajasthan, days: "8 Days", price: "₹24,499",
    desc: "Pink palaces, golden forts and camel silhouettes against a Thar sunset — the land of kings awaits.",
    about: "Rajasthan is India at full volume — cobalt towns, blush-pink bazaars, sandstone forts that glow at sunset and folk music that drifts across desert dunes. Every city is a different colour, every meal a different story.",
    bestTime: "October to March",
    highlights: [
      "Sunset over Amber Fort and Hawa Mahal in Jaipur",
      "Blue-city wander through Jodhpur's old quarter",
      "Boat ride on Lake Pichola, Udaipur",
      "Camel safari and dune camp under Thar stars",
      "Pushkar holy lake and ghats at dawn",
    ],
    gallery: [rajasthan, ladakh, varanasi],
  },
  {
    slug: "goa", name: "Goa", tag: "Beach Escape", img: goa, days: "4 Days", price: "₹12,999",
    desc: "Sun-bleached beaches, Portuguese cafés and bossa-laced sunsets on India's most loved coastline.",
    about: "Half-Portuguese, half-Konkan, all sunshine — Goa is where you trade your watch for a hammock. Whitewashed churches, candle-lit shacks, scooter rides through paddy fields and beaches for every mood.",
    bestTime: "November to February",
    highlights: [
      "Sunset shack dinner on Palolem or Vagator beach",
      "Old Goa churches and Latin Quarter of Fontainhas",
      "Dolphin spotting cruise from Sinquerim",
      "Spice farm lunch and Dudhsagar waterfall trip",
      "Saturday night market at Arpora",
    ],
    gallery: [goa, andaman, kerala],
  },
  {
    slug: "ladakh", name: "Ladakh", tag: "Himalayan Magic", img: ladakh, days: "9 Days", price: "₹32,999",
    desc: "Cross 17,000-ft passes to reach turquoise lakes and cliff-perched monasteries in the high desert.",
    about: "Ladakh is another planet — moonscape mountains, prayer flags snapping in thin air, monasteries clinging to cliffs and lakes the colour of stained glass. The kind of place that rearranges what you thought a horizon looked like.",
    bestTime: "May to September",
    highlights: [
      "Camping by the turquoise shore of Pangong Tso",
      "Nubra Valley dunes and double-humped Bactrian camels",
      "Thiksey, Hemis and Diskit monasteries",
      "Drive over Khardung La, one of the world's highest passes",
      "Magnetic Hill and the Indus-Zanskar confluence",
    ],
    gallery: [ladakh, rajasthan, kerala],
  },
  {
    slug: "varanasi", name: "Varanasi", tag: "Spiritual Journey", img: varanasi, days: "5 Days", price: "₹15,499",
    desc: "Witness aarti by the Ganges, drift past ghats at dawn — India's oldest living city in full bloom.",
    about: "Varanasi is the oldest continuously lived-in city on earth — a swirl of incense, marigolds, chanting and river light. Sit on a stone ghat at sunrise and you'll understand why pilgrims have travelled here for three thousand years.",
    bestTime: "October to March",
    highlights: [
      "Sunrise boat ride along the bathing ghats",
      "Ganga Aarti at Dashashwamedh Ghat",
      "Sarnath — where the Buddha gave his first sermon",
      "Silk weaver's quarter and BHU campus",
      "Day trip to Allahabad / Prayagraj Sangam",
    ],
    gallery: [varanasi, kerala, rajasthan],
  },
  {
    slug: "andaman", name: "Andaman", tag: "Island Paradise", img: andaman, days: "6 Days", price: "₹28,999",
    desc: "Snorkel coral reefs, sleep in beach huts under a sky thick with stars — the Bay of Bengal at her best.",
    about: "The Andamans are India's quiet secret — palm-fringed islands marooned in the Bay of Bengal, with reefs so clear they look photoshopped and beaches that still feel undiscovered.",
    bestTime: "October to May",
    highlights: [
      "Snorkel and scuba at Havelock's Elephant Beach",
      "Sunset at Radhanagar — Asia's top-ranked beach",
      "Glass-bottom boat over the reefs at Neil Island",
      "Cellular Jail sound-and-light show, Port Blair",
      "Bioluminescent kayaking on a moonless night",
    ],
    gallery: [andaman, goa, kerala],
  },
];

export const packages = [
  {
    title: "Golden Triangle",
    desc: "Delhi · Agra · Jaipur — Heritage at its finest",
    nights: "6N / 7D", from: "₹19,999",
    includes: ["4★ Hotels", "Daily Breakfast", "AC Cab", "Taj Mahal Tour", "Local Guide"],
    badge: "Best Seller",
    destinations: ["rajasthan"],
  },
  {
    title: "South India Splendor",
    desc: "Munnar · Thekkady · Alleppey · Kovalam",
    nights: "8N / 9D", from: "₹27,499",
    includes: ["Houseboat Stay", "Tea Plantation", "Spice Garden", "Beach Resort", "All Transfers"],
    badge: "Family Pick",
    destinations: ["kerala"],
  },
  {
    title: "Himalayan Odyssey",
    desc: "Manali · Leh · Pangong · Nubra Valley",
    nights: "9N / 10D", from: "₹34,999",
    includes: ["SUV Travel", "Monastery Visits", "Camp Stay", "Oxygen Support", "Permits"],
    badge: "Adventure",
    destinations: ["ladakh"],
  },
  {
    title: "Kerala Honeymoon",
    desc: "Cochin · Munnar · Thekkady · Alleppey",
    nights: "5N / 6D", from: "₹22,499",
    includes: ["Candlelight Dinner", "Houseboat Suite", "Spa Session", "Private Cab", "Flower Décor"],
    badge: "Romantic",
    destinations: ["kerala"],
  },
  {
    title: "Rajasthan Royale",
    desc: "Jaipur · Jodhpur · Udaipur · Pushkar",
    nights: "7N / 8D", from: "₹29,999",
    includes: ["Heritage Hotels", "Camel Safari", "City Palace Tour", "Lake Cruise", "Folk Evening"],
    badge: "Heritage",
    destinations: ["rajasthan"],
  },
  {
    title: "Andaman Escape",
    desc: "Port Blair · Havelock · Neil Island",
    nights: "5N / 6D", from: "₹26,499",
    includes: ["Scuba Diving", "Beach Resort", "Ferry Transfers", "Island Hopping", "Sunset Cruise"],
    badge: "Island",
    destinations: ["andaman"],
  },
  {
    title: "Goa Beach Break",
    desc: "North Goa · South Goa · Old Goa",
    nights: "3N / 4D", from: "₹14,499",
    includes: ["Beach Resort", "Sunset Cruise", "Spice Plantation", "Airport Transfers", "Daily Breakfast"],
    badge: "Quick Getaway",
    destinations: ["goa"],
  },
  {
    title: "Varanasi Spiritual Retreat",
    desc: "Varanasi · Sarnath · Prayagraj",
    nights: "4N / 5D", from: "₹16,999",
    includes: ["Heritage Hotel", "Sunrise Boat Ride", "Ganga Aarti", "Temple Tours", "Guide"],
    badge: "Spiritual",
    destinations: ["varanasi"],
  },
];

export type Vehicle = {
  slug: string;
  name: string;
  tag: string;
  img: string;
  seats: string;
  desc: string;
  features: string[];
};

export const vehicles: Vehicle[] = [
  {
    slug: "ertiga",
    name: "Maruti Ertiga",
    tag: "Compact MPV",
    img: fleetErtiga,
    seats: "6 + 1",
    desc: "The perfect companion for small families and groups. Spacious, fuel-efficient, and smooth on every terrain — from hill roads to city streets.",
    features: ["Air Conditioning", "Power Steering", "Music System", "Ample Luggage Space", "All-India Permits"],
  },
  {
    slug: "innova",
    name: "Toyota Innova Crysta",
    tag: "Premium MPV",
    img: fleetInnova,
    seats: "6 + 1",
    desc: "India's favourite premium MPV. Unmatched comfort, powerful performance, and generous cabin space make it ideal for long-distance family tours.",
    features: ["Premium Leather Seats", "Air Conditioning", "LED Headlamps", "Extra Legroom", "All-India Permits"],
  },
  {
    slug: "bus",
    name: "Luxury Tourist Bus",
    tag: "Group Travel",
    img: fleetBus,
    seats: "27 / 35 / 45",
    desc: "Spacious, comfortable coaches for large groups, corporate outings, and destination weddings. Recline and enjoy the journey together.",
    features: ["Reclining Push-Back Seats", "AC & Entertainment System", "LED Interior Lighting", "GPS Tracking", "Experienced Driver"],
  },
];

export const testimonials = [
  { name: "Priya & Arjun Sharma", trip: "Kerala Honeymoon", text: "Every detail was perfect — from the houseboat sunrise to the spice plantation tour. Swami Travels turned our honeymoon into magic." },
  { name: "Rakesh Mehta", trip: "Rajasthan Family Tour", text: "Brilliant planning. Our kids loved the camel safari and the team handled every hiccup before we even noticed. Booking again next year." },
  { name: "Anita Iyer", trip: "Ladakh Adventure", text: "Professional, warm, and incredibly well-organised. The guides knew every hidden viewpoint. A trip I'll remember forever." },
];
