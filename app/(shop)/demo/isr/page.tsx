
import { getRandomQuote } from "@/lib/api"
import { cacheLife } from "next/cache"

// export const revalidate=10

export default async function IsrPage(){
    "use cache"
    cacheLife({
        revalidate:20
    })
    const quote=await getRandomQuote()
    const time=new Date().toLocaleString("en-IN")
    return (
    <main className="p-8">
        <h1 className="text-2xl font-bold">isr page</h1>
        <p className="mt-2">page creation time ={time}</p>
        <p className="mt-4 italic">{quote.quote}</p>
        <p className="mt-4 bold">{quote.author}</p>
        
    </main>
    )
}