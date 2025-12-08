import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function POST() {
  try {
  const records = await db.insert(advocates).values(advocateData);
  } catch (error) {
    console.error('Database error:', error);
    return Response.json(
      { error: 'Failed to seed database' }, 
      { status: 500 }
    );
  }
  return Response.json({ message: 'Database seeded successfully' }, { status: 200 });
}