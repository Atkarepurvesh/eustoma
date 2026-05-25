import { Router } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { CreateInquiryBody } from "@workspace/api-zod";

const router = Router();

router.post("/inquiries", async (req, res) => {
  try {
    const body = CreateInquiryBody.parse(req.body);
    const [inquiry] = await db.insert(inquiriesTable).values({
      name: body.name,
      email: body.email,
      phone: body.phone ?? null,
      company: body.company ?? null,
      country: body.country ?? null,
      message: body.message,
      productIds: body.productIds ?? [],
      inquiryType: body.inquiryType,
      status: "pending",
    }).returning();

    res.status(201).json({
      ...inquiry,
      createdAt: inquiry.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error creating inquiry");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/inquiries", async (req, res) => {
  try {
    const inquiries = await db.select().from(inquiriesTable).orderBy(inquiriesTable.createdAt);
    res.json(inquiries.map(i => ({ ...i, createdAt: i.createdAt.toISOString() })));
  } catch (err) {
    req.log.error({ err }, "Error listing inquiries");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
