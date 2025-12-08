import db from "../../../db";
import { advocates } from "../../../db/schema";

export async function GET() {
  try {
    const data = await db.select().from(advocates);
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