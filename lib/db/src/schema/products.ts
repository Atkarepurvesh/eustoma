import { pgTable, serial, text, numeric, boolean, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  composition: text("composition").notNull(),
  category: text("category").notNull(),
  subcategory: text("subcategory"),
  pack: text("pack").notNull(),
  packType: text("pack_type").notNull(),
  mrpInr: numeric("mrp_inr", { precision: 10, scale: 2 }).notNull(),
  exportPriceInr: numeric("export_price_inr", { precision: 10, scale: 2 }).notNull(),
  exportPriceUsd: numeric("export_price_usd", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("image_url"),
  moq: text("moq"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true, createdAt: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;

export const inquiriesTable = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  country: text("country"),
  message: text("message").notNull(),
  productIds: jsonb("product_ids").$type<number[]>().default([]),
  inquiryType: text("inquiry_type").notNull().default("general"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiriesTable).omit({ id: true, createdAt: true, status: true });
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiriesTable.$inferSelect;
