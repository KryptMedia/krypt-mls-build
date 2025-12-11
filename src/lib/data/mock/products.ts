/**
 * Mock Product Data
 *
 * This file contains mock data for development and testing.
 * Replace with actual API calls in production.
 */

import { Product } from "@/types/product";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Product One",
    description: "Description for product one",
    price: 99.99,
    image: "/products/product-1.png",
    category: "electronics",
    featured: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    name: "Product Two",
    description: "Description for product two",
    price: 149.99,
    image: "/products/product-2.png",
    category: "accessories",
    featured: false,
    createdAt: new Date("2024-02-15"),
  },
];
