import { Suspense } from "react";
import { connection } from "next/server";
import { getRandomQuote } from "@/lib/api";

async function Quote() {
  await connection();
  const quote = await getRandomQuote();
  const time = new Date().toLocaleTimeString("en-IN");

  return (
    <>
      <p className="mt-2">Page banne ka time: {time}</p>
      <p className="mt-4 italic">{quote.quote}</p>
      <p className="mt-4 font-bold">{quote.author}</p>
    </>
  );
}

export default function DynamicPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dynamic Page</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Quote />
      </Suspense>
    </main>
  );
}