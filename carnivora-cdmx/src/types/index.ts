export interface Product {
  id: string;
  name: string;
  scientificName: string;
  price: number;
  images: string[];
  description: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  category: string;
  stock: number;
  featured: boolean;
  new: boolean;
  onSale: boolean;
  salePrice?: number;
  care: {
    light: string;
    water: string;
    humidity: string;
    temperature: string;
  };
  size: string;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface FilterOptions {
  category?: string;
  difficulty?: string;
  priceRange?: [number, number];
  search?: string;
  sortBy?: 'name' | 'price-asc' | 'price-desc' | 'popular';
}
