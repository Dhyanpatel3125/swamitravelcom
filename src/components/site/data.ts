import kerala from "@/assets/dest-kerala.jpg";
import rajasthan from "@/assets/dest-rajasthan.jpg";
import goa from "@/assets/dest-goa.jpg";
import ladakh from "@/assets/dest-ladakh.jpg";
import varanasi from "@/assets/dest-varanasi.jpg";
import andaman from "@/assets/dest-andaman.jpg";

export const destinations = [
  { slug: "kerala", name: "Kerala", tag: "Backwaters", img: kerala, days: "6 Days", price: "₹18,999",
    desc: "Glide through emerald backwaters on a traditional houseboat, sip cardamom tea in misty Munnar hills." },
  { slug: "rajasthan", name: "Rajasthan", tag: "Royal Heritage", img: rajasthan, days: "8 Days", price: "₹24,499",
    desc: "Pink palaces, golden forts and camel silhouettes against a Thar sunset — the land of kings awaits." },
  { slug: "goa", name: "Goa", tag: "Beach Escape", img: goa, days: "4 Days", price: "₹12,999",
    desc: "Sun-bleached beaches, Portuguese cafés and bossa-laced sunsets on India's most loved coastline." },
  { slug: "ladakh", name: "Ladakh", tag: "Himalayan Magic", img: ladakh, days: "9 Days", price: "₹32,999",
    desc: "Cross 17,000-ft passes to reach turquoise lakes and cliff-perched monasteries in the high desert." },
  { slug: "varanasi", name: "Varanasi", tag: "Spiritual Journey", img: varanasi, days: "5 Days", price: "₹15,499",
    desc: "Witness aarti by the Ganges, drift past ghats at dawn — India's oldest living city in full bloom." },
  { slug: "andaman", name: "Andaman", tag: "Island Paradise", img: andaman, days: "6 Days", price: "₹28,999",
    desc: "Snorkel coral reefs, sleep in beach huts under a sky thick with stars — the Bay of Bengal at her best." },
];

export const packages = [
  {
    title: "Golden Triangle",
    desc: "Delhi · Agra · Jaipur — Heritage at its finest",
    nights: "6N / 7D", from: "₹19,999",
    includes: ["4★ Hotels", "Daily Breakfast", "AC Cab", "Taj Mahal Tour", "Local Guide"],
    badge: "Best Seller",
  },
  {
    title: "South India Splendor",
    desc: "Munnar · Thekkady · Alleppey · Kovalam",
    nights: "8N / 9D", from: "₹27,499",
    includes: ["Houseboat Stay", "Tea Plantation", "Spice Garden", "Beach Resort", "All Transfers"],
    badge: "Family Pick",
  },
  {
    title: "Himalayan Odyssey",
    desc: "Manali · Leh · Pangong · Nubra Valley",
    nights: "9N / 10D", from: "₹34,999",
    includes: ["SUV Travel", "Monastery Visits", "Camp Stay", "Oxygen Support", "Permits"],
    badge: "Adventure",
  },
  {
    title: "Kerala Honeymoon",
    desc: "Cochin · Munnar · Thekkady · Alleppey",
    nights: "5N / 6D", from: "₹22,499",
    includes: ["Candlelight Dinner", "Houseboat Suite", "Spa Session", "Private Cab", "Flower Décor"],
    badge: "Romantic",
  },
  {
    title: "Rajasthan Royale",
    desc: "Jaipur · Jodhpur · Udaipur · Pushkar",
    nights: "7N / 8D", from: "₹29,999",
    includes: ["Heritage Hotels", "Camel Safari", "City Palace Tour", "Lake Cruise", "Folk Evening"],
    badge: "Heritage",
  },
  {
    title: "Andaman Escape",
    desc: "Port Blair · Havelock · Neil Island",
    nights: "5N / 6D", from: "₹26,499",
    includes: ["Scuba Diving", "Beach Resort", "Ferry Transfers", "Island Hopping", "Sunset Cruise"],
    badge: "Island",
  },
];

export const testimonials = [
  { name: "Priya & Arjun Sharma", trip: "Kerala Honeymoon", text: "Every detail was perfect — from the houseboat sunrise to the spice plantation tour. Swami Travels turned our honeymoon into magic." },
  { name: "Rakesh Mehta", trip: "Rajasthan Family Tour", text: "Brilliant planning. Our kids loved the camel safari and the team handled every hiccup before we even noticed. Booking again next year." },
  { name: "Anita Iyer", trip: "Ladakh Adventure", text: "Professional, warm, and incredibly well-organised. The guides knew every hidden viewpoint. A trip I'll remember forever." },
];
