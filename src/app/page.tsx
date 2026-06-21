import { advocateData } from "../db/seed/advocates";
import AdvocateList from "../components/AdvocateList";
import { HydrateAtoms } from "../components/HydrateAtoms";

export default async function Home() {
  // In a real Next.js application, Server Components allow you to fetch data directly 
  // from your database without needing an API route or client-side useEffect.
  // Example: const data = await db.select().from(advocates);
  
  const data = advocateData;

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <HydrateAtoms initialAdvocates={data}>
        <AdvocateList />
      </HydrateAtoms>
    </main>
  );
}
