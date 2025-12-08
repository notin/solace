import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";
import { isAdvocate } from "@/validator";

export async function POST() {
  try {
    // Validate all seed data before inserting
    const invalidRecords = advocateData.filter(record => !isAdvocate(record));
    if (invalidRecords.length > 0) {
      console.error('Invalid advocate data found in seed data:', invalidRecords);
      return Response.json(
        { error: 'Invalid data format in seed data' },
        { status: 400 }
      );
    }
    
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