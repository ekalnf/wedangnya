"use server";

import { revalidatePath } from "next/cache";
import { sql, ensureTable } from "@/lib/db";

export async function addProduct(formData) {
  const name = String(formData.get("name") || "").trim().slice(0, 80);
  const price = Number.parseInt(String(formData.get("price") || ""), 10);
  const description = String(formData.get("description") || "").trim().slice(0, 200);

  if (!name || !Number.isInteger(price) || price < 0) return;

  await ensureTable();
  await sql`insert into products (name, price, description) values (${name}, ${price}, ${description})`;
  revalidatePath("/");
}
