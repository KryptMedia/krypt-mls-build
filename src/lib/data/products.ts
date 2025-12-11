/**
 * Product Data Fetching Functions
 *
 * Contains all product-related data fetching logic.
 * These functions should be used in Server Components.
 */

import { Product } from "@/types/product";
import { mockProducts } from "./mock/products";

export async function getProduct(id: string): Promise<Product | null> {
  // TODO: Replace with actual data fetching
  return mockProducts.find((product) => product.id === id) ?? null;
}

export async function getProducts(): Promise<Product[]> {
  // TODO: Replace with actual data fetching
  return mockProducts;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  // TODO: Replace with actual data fetching
  return mockProducts.filter((product) => product.featured);
}
