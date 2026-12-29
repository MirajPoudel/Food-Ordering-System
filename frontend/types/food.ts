export type Food = {
  id: string;
  name: string;
  description: string;
  price: number; // Nepali rupees
  category: string;
  image: string;
  available: boolean;
};

export type CartItem = Food & { quantity: number };
