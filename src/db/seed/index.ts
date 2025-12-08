const postgres = require("postgres");
import { advocateData } from "./advocates";

const runSeed = async () => {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");

  console.log("Connecting to database...");

  const sql = postgres(process.env.DATABASE_URL, { max: 1 });

  console.log(`Processing ${advocateData.length} advocates...`);

  let inserted = 0;
  let skipped = 0;

  // Insert each advocate if not already exists
  for (const advocate of advocateData) {
    // Check if advocate already exists (by first_name, last_name, and phone_number)
    const existing = await sql`
      SELECT id FROM advocates 
      WHERE first_name = ${advocate.firstName} 
        AND last_name = ${advocate.lastName} 
        AND phone_number = ${advocate.phoneNumber}
      LIMIT 1
    `;

    if (existing.length > 0) {
      console.log(`  Skipped: ${advocate.firstName} ${advocate.lastName} (already exists)`);
      skipped++;
      continue;
    }

    await sql`
      INSERT INTO advocates (first_name, last_name, city, degree, payload, years_of_experience, phone_number)
      VALUES (
        ${advocate.firstName},
        ${advocate.lastName},
        ${advocate.city},
        ${advocate.degree},
        ${JSON.stringify(advocate.specialties)},
        ${advocate.yearsOfExperience},
        ${advocate.phoneNumber}
      )
    `;
    console.log(`  Inserted: ${advocate.firstName} ${advocate.lastName}`);
    inserted++;
  }

  console.log(`\nSummary: ${inserted} inserted, ${skipped} skipped`);

  await sql.end();
};

runSeed()
  .then(() => {
    console.log("Successfully seeded database with advocate data.");
    process.exit(0);
  })
  .catch((e) => {
    console.error("Failed to seed database.");
    console.error(e);
    process.exit(1);
  });

