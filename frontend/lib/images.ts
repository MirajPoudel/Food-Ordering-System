// The backend has no image column, so a photo is chosen by category.
const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=70`;

const byCategory: Record<string, string> = {
  momo: img("1534422298391-e4f8c172dddb"),
  burger: img("1568901346375-23c9450c58cd"),
  pizza: img("1574071318508-1cdbab80d002"),
  noodle: img("1585032226651-759b368d7246"),
  healthy: img("1512621776951-a57141f2eefd"),
  dessert: img("1578985545062-69928b1d9587"),
  drink: img("1513558161293-cdaf765ed2fd"),
};

export const heroImage = byCategory.momo;

// "Burgers", "burger" and "BURGER" all match. Unknown categories show an icon.
export const imageFor = (category: string) =>
  byCategory[category.trim().toLowerCase().replace(/s$/, "")] ?? "";
