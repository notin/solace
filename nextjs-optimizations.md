# Next.js Optimization Changes

Here is a breakdown of the optimizations made to utilize the best features of the Next.js App Router:

## 1. Utilizing React Server Components (RSC)
Previously, `page.tsx` was marked entirely with `"use client"` and used `useEffect` to fetch data from `/api/advocates` on the client side.

**The Fix:** `page.tsx` is now a **React Server Component** (the default in Next.js App Router). Data is fetched directly on the server before the page even renders. 
- **Benefits:** This removes client-side loading states (no layout shifts), reduces the amount of JavaScript sent to the browser, and significantly improves SEO since the initial HTML comes fully populated with the advocate data.

## 2. Removing the Unnecessary API Route Fetch
With Server Components, you can fetch data *directly* from your database or data source. 

**The Fix:** Instead of making an HTTP `fetch` call to `/api/advocates`, we now directly import and access the data (`advocateData` or `db.select()`) directly in the server component.
- **Benefits:** Eliminates network waterfall requests and overhead from making an HTTP request to your own API.

## 3. Isolating Interactivity in a Client Component
The search functionality requires interactivity (handling `onChange` events and storing React state).

**The Fix:** We extracted the interactive filtering and table rendering into a new dedicated component: `src/components/AdvocateList.tsx`. This file is explicitly marked with `"use client"`. The Server Component (`page.tsx`) passes the pre-fetched data to this Client Component as the `initialAdvocates` prop.
- **Benefits:** You get the best of both worlds—fast server rendering for the initial data, while maintaining instant, real-time client-side filtering without needing to make network requests on every keystroke.

## 4. Fixing React Anti-Patterns
Previously, the code updated the search term display by directly mutating the DOM:
```javascript
const el = document.getElementById("search-term");
if (el) el.innerHTML = searchTerm;
```

**The Fix:** Direct DOM manipulation is an anti-pattern in React and can cause bugs when React tries to re-render. We replaced this with a standard React state variable (`const [searchTerm, setSearchTerm] = useState("")`) which is safely rendered in the JSX.
