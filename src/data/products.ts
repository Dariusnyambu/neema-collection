import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import p7 from "@/assets/p7.jpg";
import p8 from "@/assets/p8.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: "NEW" | "HOT" | "-30%" | "-50%";
};

export const products: Product[] = [
  { id: "1", name: "Satin Wrap Midi Dress", category: "Women", price: 3499, oldPrice: 4999, image: p1, rating: 4.8, reviews: 124, badge: "-30%" },
  { id: "2", name: "Purple Splash Oversized Tee", category: "Men", price: 1899, image: p2, rating: 4.6, reviews: 86, badge: "NEW" },
  { id: "3", name: "Ankara Crop Top", category: "Women", price: 2199, oldPrice: 2999, image: p3, rating: 4.9, reviews: 203, badge: "HOT" },
  { id: "4", name: "Crystal Bow Stiletto Heels", category: "Shoes", price: 4599, oldPrice: 6999, image: p4, rating: 4.7, reviews: 312, badge: "-30%" },
  { id: "5", name: "Slim Fit Dark Denim", category: "Men", price: 2899, image: p5, rating: 4.5, reviews: 178 },
  { id: "6", name: "Quilted Chain Mini Bag", category: "Bags", price: 3299, oldPrice: 4500, image: p6, rating: 4.9, reviews: 421, badge: "-30%" },
  { id: "7", name: "Color-Block Kids Hoodie", category: "Kids", price: 1599, image: p7, rating: 4.8, reviews: 92, badge: "NEW" },
  { id: "8", name: "Gold Chrono Wristwatch", category: "Accessories", price: 5499, oldPrice: 7999, image: p8, rating: 4.7, reviews: 156, badge: "HOT" },
];

import catW from "@/assets/cat-women.jpg";
import catM from "@/assets/cat-men.jpg";
import catK from "@/assets/cat-kids.jpg";
import catB from "@/assets/cat-bags.jpg";
import catS from "@/assets/cat-shoes.jpg";
import catA from "@/assets/cat-accessories.jpg";

export const categories = [
  { name: "Women", count: "240+ items", image: catW },
  { name: "Men", count: "180+ items", image: catM },
  { name: "Shoes", count: "120+ items", image: catS },
  { name: "Bags", count: "90+ items", image: catB },
  { name: "Kids", count: "75+ items", image: catK },
  { name: "Accessories", count: "150+ items", image: catA },
];
