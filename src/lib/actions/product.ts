"use server";

/**
 * Product Server Actions
 *
 * Contains all product-related server actions.
 */

import { revalidatePath } from "next/cache";

export type ProductActionState = {
  error?: string;
  success?: boolean;
  productId?: string;
};

export async function createProduct(
  prevState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = formData.get("price") as string;

  if (!name || !price) {
    return { error: "Name and price are required" };
  }

  // TODO: Create product in database
  // const product = await db.product.create({ name, description, price });
  console.log("Creating product:", { name, description, price });

  revalidatePath("/products");
  return { success: true, productId: "new-product-id" };
}

export async function updateProduct(
  productId: string,
  prevState: ProductActionState,
  formData: FormData,
): Promise<ProductActionState> {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = formData.get("price") as string;

  if (!name || !price) {
    return { error: "Name and price are required" };
  }

  // TODO: Update product in database
  // await db.product.update(productId, { name, description, price });
  console.log("Updating product:", { productId, name, description, price });

  revalidatePath("/products");
  revalidatePath(`/products/${productId}`);
  return { success: true };
}

export async function deleteProduct(
  productId: string,
): Promise<ProductActionState> {
  // TODO: Implement actual product deletion logic
  // await db.product.delete(productId);
  console.log("Deleting product:", productId);

  revalidatePath("/products");
  return { success: true };
}
