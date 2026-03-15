"use server";
import db from "@/lib/db";

export async function getSiteData() {
  const testimonials = db.prepare('SELECT * FROM testimonials').all();
  const stats = db.prepare('SELECT * FROM stats').all();
  return { testimonials, stats };
}
