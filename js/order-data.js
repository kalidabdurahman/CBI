const pickupClosures = [
  { start: "2027-02-08", end: "2027-03-11" },
];

const pickupSchedule2027 = [
  { start: "2027-01-01", end: "2027-05-09", weekdays: [0, 5, 6], daysLabel: "Friday through Sunday" },
  { start: "2027-05-12", end: "2027-08-22", weekdays: [0, 3, 4, 5, 6], daysLabel: "Wednesday through Sunday" },
  { start: "2027-08-27", end: "2027-12-12", weekdays: [0, 5, 6], daysLabel: "Friday through Sunday" },
];

function getBlockedPickupDateMessage(dateValue) {
  if (!dateValue) return "";

  if (pickupClosures.some(({ start, end }) => dateValue >= start && dateValue <= end)) {
    return "⚠️ That date is unavailable. Please choose another day.";
  }

  const weekday = new Date(`${dateValue}T00:00:00Z`).getUTCDay();
  if (dateValue.startsWith("2027-")) {
    const period = pickupSchedule2027.find(({ start, end }) => dateValue >= start && dateValue <= end);
    if (!period) {
      return "⚠️ That date is unavailable. Please choose another day.";
    }
    if (!period.weekdays.includes(weekday)) {
      return `⚠️ Orders are available ${period.daysLabel} during this period. Please choose another day.`;
    }
  } else if (weekday === 1 || weekday === 2) {
    return "⚠️ Mondays and Tuesdays are unavailable. Please pick another day.";
  }

  return "";
}

const flavorOptions = [
  "French Vanilla",
  "Double Chocolate",
  "Marble",
  "Confetti",
  "Lemon",
  "Strawberry",
  "Red Velvet",
  "Cookies & Cream",
  "Biscoff Swirl"
];

const frostingOptions = [
  "Vanilla Buttercream", "Chocolate Buttercream"
];

const fillingOptions = [
  "Cream Cheese", "Whipped Cream", "Raspberry Jam",  "Blueberry Jam", "Lemon Jam", "Strawberries", "Strawberries & Cream", "Chocolate Fudge",
  "Cookies & Cream", "Lotus Biscoff", "Reese's Peanut Butter"
];

const tastingFrostingOptions = [
  "Vanilla Buttercream",
  "Chocolate Buttercream"
];

const rectangleSizes = {
  '8″ × 5″ Rectangle':  { price: "$130", serves: "Feeds 12–20" },
  '12″ × 5″ Rectangle': { price: "$180", serves: "Feeds 20–25" },
  '16″ × 5″ Rectangle': { price: "$200", serves: "Feeds 30–35" },
  '18″ × 5″ Rectangle': { price: "$220", serves: "Feeds 45–55", deliveryOnly: true },
  '20″ × 5″ Rectangle': { price: "$250", serves: "Feeds 55–65", deliveryOnly: true },
  '24″ × 5″ Rectangle': { price: "$280", serves: "Feeds 65–75", deliveryOnly: true },
  '28″ × 5″ Rectangle': { price: "$320", serves: "Feeds 75–85", deliveryOnly: true }
};

const sizeOptions = {
  rectangle: Object.keys(rectangleSizes),
  heart: ["4\" Heart", "6\" Heart", "8\" Heart"],
  round: ["4\" Round", "6\" Round", "8\" Round", "10\" Round", "12\" Round"],
  tiered: [
    "4\" + 6\" Tiered",
    "6\" + 8\" Tiered",
    "8\" + 10\" Tiered",
    "4\" + 6\" + 8\" Tiered",
    "6\" + 8\" + 10\" Tiered"
  ],
  dessert: ["1/2 Dozen (6) Cupcakes", "1 Dozen (12) Cupcakes", "1 Dozen (12) Cake Cups"]
};

const sizeDetails = {
  ...rectangleSizes,
  '4" Heart': { price: "$50", serves: "Feeds 2–4" },
  '6" Heart': { price: "$110", serves: "Feeds 13–19" },
  '8" Heart': { price: "$160", serves: "Feeds 25–30" },

  '4" Round': { price: "$50", serves: "Feeds 4–6" },
  '6" Round': { price: "$100", serves: "Feeds 12–17" },
  '8" Round': { price: "$150", serves: "Feeds 25–35" },
  '10" Round': { price: "$185", serves: "Feeds 40–50" },
  '12" Round': { price: "$230", serves: "Feeds 60–70" },

  '4" + 6" Tiered': { price: "$160", serves: "Feeds 20–30" },
  '6" + 8" Tiered': { price: "$240", serves: "Feeds 50–60" },
  '8" + 10" Tiered': { price: "$300", serves: "Feeds 90–100" },
  '4" + 6" + 8" Tiered': { price: "$310", serves: "Feeds 70–80" },
  '6" + 8" + 10" Tiered': { price: "$410", serves: "Feeds 115–135" },

  "1/2 Dozen (6) Cupcakes": { price: "$25", serves: "6 Cupcakes" },
  "1 Dozen (12) Cupcakes": { price: "$35", serves: "12 Cupcakes" },
  "1 Dozen (12) Cake Cups": { price: "$25", serves: "12 Cake Cups" }
};

const dessertPricing = {
  cupcakes: {
    halfDozenPrice: 25,
    tiers: [
      { min: 1, max: 1, perDozen: 35 },
      { min: 2, max: 4, perDozen: 32 },
      { min: 5, max: 7, perDozen: 30 },
      { min: 8, max: 10, perDozen: 28 }
    ]
  },
  cake_cups: {
    tiers: [
      { min: 1, max: 1, perDozen: 30 },
      { min: 2, max: 4, perDozen: 28 },
      { min: 5, max: 7, perDozen: 27 },
      { min: 8, max: 10, perDozen: 26 }
    ]
  },
  pretzel_rods: {
    tiers: [
      { min: 1, max: 1, perDozen: 25 },
      { min: 2, max: 4, perDozen: 24 },
      { min: 5, max: 7, perDozen: 23 },
      { min: 8, max: 10, perDozen: 22 }
    ]
  },
  cake_pops: {
    tiers: [
      { min: 1, max: 1, perDozen: 30 },
      { min: 2, max: 4, perDozen: 28 },
      { min: 5, max: 7, perDozen: 27 },
      { min: 8, max: 10, perDozen: 26 }
    ]
  }
};

const dessertTypeLabels = {
  cupcakes: "Cupcakes",
  cake_cups: "Cake Cups",
  pretzel_rods: "Pretzel Rods",
  cake_pops: "Cake Pops"
};

const clearBoxPrices = {
  '4" Heart': 3,
  '4" Round': 3,
  '6" Heart': 5,
  '6" Round': 5,
  '8" Heart': 7,
  '8" Round': 7,
  '10" Round': 9
};

const threeTierTieredSizes = [
  '4" + 6" + 8" Tiered',
  '6" + 8" + 10" Tiered'
];

function sizeRequiresDelivery(size) {
  return threeTierTieredSizes.includes(size) || rectangleSizes[size]?.deliveryOnly === true;
}
