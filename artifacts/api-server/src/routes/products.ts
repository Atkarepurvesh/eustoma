import { Router } from "express";
import { db, productsTable, insertProductSchema } from "@workspace/db";
import { eq, ilike, and, sql, or } from "drizzle-orm";
import { z } from "zod/v4";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/products", async (req, res) => {
  try {
    const query = ListProductsQueryParams.parse(req.query);
    const page = query.page ?? 1;
    const limit = query.limit ?? 50;
    const offset = (page - 1) * limit;

    const conditions = [];
    if (query.category) {
      conditions.push(eq(productsTable.category, query.category));
    }
    if (query.search) {
      conditions.push(
        or(
          ilike(productsTable.name, `%${query.search}%`),
          ilike(productsTable.composition, `%${query.search}%`)
        )
      );
    }
    conditions.push(eq(productsTable.isActive, true));

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const [products, countResult] = await Promise.all([
      db.select().from(productsTable).where(where).limit(limit).offset(offset),
      db.select({ count: sql<number>`count(*)::int` }).from(productsTable).where(where),
    ]);

    res.json({
      products: products.map(p => ({
        ...p,
        mrpInr: parseFloat(p.mrpInr),
        exportPriceInr: parseFloat(p.exportPriceInr),
        exportPriceUsd: parseFloat(p.exportPriceUsd),
      })),
      total: countResult[0]?.count ?? 0,
      page,
      limit,
    });
  } catch (err) {
    req.log.error({ err }, "Error listing products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/products", async (req, res) => {
  try {
    const body = CreateProductBody.parse(req.body);
    const exportPriceInr = body.mrpInr * 1.40;
    const exportPriceUsd = exportPriceInr / 85;

    const [product] = await db.insert(productsTable).values({
      ...body,
      mrpInr: body.mrpInr.toString(),
      exportPriceInr: exportPriceInr.toFixed(2),
      exportPriceUsd: exportPriceUsd.toFixed(2),
    }).returning();

    res.status(201).json({
      ...product,
      mrpInr: parseFloat(product.mrpInr),
      exportPriceInr: parseFloat(product.exportPriceInr),
      exportPriceUsd: parseFloat(product.exportPriceUsd),
    });
  } catch (err) {
    req.log.error({ err }, "Error creating product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const { id } = GetProductParams.parse({ id: parseInt(req.params.id) });
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) return res.status(404).json({ error: "Not found" });
    res.json({
      ...product,
      mrpInr: parseFloat(product.mrpInr),
      exportPriceInr: parseFloat(product.exportPriceInr),
      exportPriceUsd: parseFloat(product.exportPriceUsd),
    });
  } catch (err) {
    req.log.error({ err }, "Error getting product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/products/:id", async (req, res) => {
  try {
    const { id } = UpdateProductParams.parse({ id: parseInt(req.params.id) });
    const body = UpdateProductBody.parse(req.body);

    const updateData: Record<string, unknown> = { ...body };
    if (body.mrpInr !== undefined) {
      updateData.mrpInr = body.mrpInr.toString();
      updateData.exportPriceInr = (body.mrpInr * 1.40).toFixed(2);
      updateData.exportPriceUsd = ((body.mrpInr * 1.40) / 85).toFixed(2);
    }

    const [product] = await db.update(productsTable).set(updateData).where(eq(productsTable.id, id)).returning();
    if (!product) return res.status(404).json({ error: "Not found" });

    res.json({
      ...product,
      mrpInr: parseFloat(product.mrpInr),
      exportPriceInr: parseFloat(product.exportPriceInr),
      exportPriceUsd: parseFloat(product.exportPriceUsd),
    });
  } catch (err) {
    req.log.error({ err }, "Error updating product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const { id } = DeleteProductParams.parse({ id: parseInt(req.params.id) });
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const counts = await db
      .select({ category: productsTable.category, count: sql<number>`count(*)::int` })
      .from(productsTable)
      .where(eq(productsTable.isActive, true))
      .groupBy(productsTable.category);

    const categoryDescriptions: Record<string, string> = {
      "Injection": "Sterile injectable formulations for hospital and clinical use",
      "IV Infusion": "Intravenous infusion solutions for critical care",
      "Tablet/Capsule": "Oral solid dosage forms including tablets and capsules",
      "Softgel": "Soft gelatin capsules for enhanced bioavailability",
      "Syrup": "Liquid oral formulations including syrups and suspensions",
      "Dry Powder": "Dry powder formulations including sachets and tins",
      "External Use": "Topical formulations for external application",
      "Eye Drops": "Ophthalmic preparations for eye care",
      "Drops": "Oral drops for paediatric and specific use",
      "Respules": "Nebuliser suspensions for respiratory conditions",
    };

    const categoryOrder = ["Injection", "IV Infusion", "Tablet/Capsule", "Softgel", "Syrup", "Dry Powder", "External Use", "Eye Drops", "Drops", "Respules"];

    const result = counts.map(c => ({
      name: c.category,
      slug: c.category.toLowerCase().replace(/\//g, "-").replace(/\s+/g, "-"),
      count: c.count,
      description: categoryDescriptions[c.category] ?? null,
    })).sort((a, b) => {
      const ai = categoryOrder.indexOf(a.name);
      const bi = categoryOrder.indexOf(b.name);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error listing categories");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const [totals, counts] = await Promise.all([
      db.select({ count: sql<number>`count(*)::int` }).from(productsTable).where(eq(productsTable.isActive, true)),
      db.select({ category: productsTable.category, count: sql<number>`count(*)::int` })
        .from(productsTable)
        .where(eq(productsTable.isActive, true))
        .groupBy(productsTable.category),
    ]);

    const categoryCounts = counts.map(c => ({
      name: c.category,
      slug: c.category.toLowerCase().replace(/\//g, "-").replace(/\s+/g, "-"),
      count: c.count,
      description: null,
    }));

    res.json({
      totalProducts: totals[0]?.count ?? 0,
      totalCategories: categoryCounts.length,
      totalInquiries: 0,
      exportCountries: 45,
      categoryCounts,
    });
  } catch (err) {
    req.log.error({ err }, "Error getting stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
