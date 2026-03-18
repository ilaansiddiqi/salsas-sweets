import type { PopUpEvent, CateringPackage } from "@/types";

export const upcomingEvents: PopUpEvent[] = [
  {
    id: "e1",
    name: "Austin Farmers Market",
    date: "March 22, 2026",
    time: "8:00 AM – 1:00 PM",
    location: "HOPE Farmers Market",
    address: "414 Waller St, Austin, TX 78702",
    description:
      "Our weekly Saturday pop-up! Come grab fresh cookies, seasonal pastries, and chat with Salsa. Pre-orders available for pickup.",
    featured: true,
  },
  {
    id: "e2",
    name: "South Congress Food Festival",
    date: "April 5, 2026",
    time: "11:00 AM – 6:00 PM",
    location: "South Congress Avenue",
    address: "1600 S Congress Ave, Austin, TX 78704",
    description:
      "A full day of food, fun, and flavor on SoCo! We'll have our complete menu plus a festival-exclusive Mango Lassi Tart.",
    featured: true,
  },
  {
    id: "e3",
    name: "East Side Night Market",
    date: "April 12, 2026",
    time: "5:00 PM – 10:00 PM",
    location: "East Austin",
    address: "1100 E 5th St, Austin, TX 78702",
    description:
      "Evening vibes, twinkle lights, and dessert. We're bringing our full cookie lineup plus hot chai to pair with every bite.",
  },
  {
    id: "e4",
    name: "Texas Monthly BBQ Fest",
    date: "April 26, 2026",
    time: "10:00 AM – 5:00 PM",
    location: "Austin American-Statesman Grounds",
    address: "305 S Congress Ave, Austin, TX 78704",
    description:
      "Texas meets Bangladesh at the state's biggest BBQ celebration. Look for our Jaggery Pecan Pie and Chai Spice Brownies!",
    featured: true,
  },
];

export const cateringPackages: CateringPackage[] = [
  {
    id: "cookie-box",
    name: "The Royal Cookie Box",
    description:
      "A beautifully packaged assortment of our signature cookies. Perfect for corporate gifts, party favors, or just treating yourself royally.",
    minGuests: 6,
    maxGuests: 50,
    pricePerPerson: 8,
    includes: [
      "Assortment of 3 signature cookies per person",
      "Custom branded packaging",
      "Personalized note card",
      "Flavor menu selection",
    ],
  },
  {
    id: "dessert-table",
    name: "The Grand Dessert Table",
    description:
      "A stunning spread of sweets styled to match your event. Cookies, pastries, mini cakes, and seasonal specialties — the full Salsa experience.",
    minGuests: 20,
    maxGuests: 150,
    pricePerPerson: 15,
    includes: [
      "4-5 varieties of sweets",
      "Styled display setup and breakdown",
      "Custom flavor selection consultation",
      "Serving ware and signage",
      "On-site attendant for 2 hours",
    ],
  },
  {
    id: "wedding",
    name: "The Empress Wedding Package",
    description:
      "A bespoke dessert experience for your big day. Includes a custom cake, dessert bar, and tasting session. Fit for royalty — because that's what you are.",
    minGuests: 50,
    maxGuests: 300,
    pricePerPerson: 22,
    includes: [
      "Custom 2-3 tier celebration cake",
      "Dessert bar with 5-6 varieties",
      "Pre-event tasting for 4 guests",
      "Full styling and display setup",
      "On-site attendant for event duration",
      "Personalized menu cards",
      "Late-night cookie box add-on available",
    ],
  },
];
