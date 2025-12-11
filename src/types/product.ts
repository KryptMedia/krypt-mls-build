/**
 * Product Types
 *
 * Type definitions for product-related entities.
 */

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  category: string;
  featured: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}
