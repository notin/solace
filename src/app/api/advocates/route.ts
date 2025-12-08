import db from "../../../db";
import { advocates } from "../../../db/schema";
import { isAdvocate } from "@/validator";

export async function GET() {
  try {
    const data = await db.select().from(advocates);
    
    // Validate all returned data
    const invalidRecords = data.filter(record => !isAdvocate(record));
    if (invalidRecords.length > 0) {
      console.error('Invalid advocate data found:', invalidRecords);
      return Response.json(
        { error: 'Invalid data format returned from database' },
        { status: 500 }
      );
    }
    
    // Empty array is fine - just means no advocates yet
    return Response.json({ data }, { status: 200 });
  } catch (error) {
    // This is an actual error that needs handling
    console.error('Database error:', error);
    return Response.json(
      { error: 'Failed to fetch advocates' }, 
      { status: 500 }
    );
  }
}