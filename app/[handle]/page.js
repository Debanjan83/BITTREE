import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation"

export default async function Page({ params }) {
    const handle = params.handle
    const client = await clientPromise
    const db = client.db("bittree")
    const collection = db.collection("links")
    const item = await collection.findOne({ handle })

    if (!item) {
        return notFound()
    }

    return (
        <div className="min-h-screen flex justify-center items-start bg-gradient-to-br from-purple-400 via-pink-400 to-yellow-200 py-16 px-4">
            {item && (
                <div className="flex flex-col items-center gap-6 bg-white/30 backdrop-blur-md rounded-3xl p-8 shadow-2xl max-w-md w-full">
                    <img
                        src={item.pic}
                        alt={item.handle}
                        className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
                    />
                    <span className="font-bold text-2xl text-gray-800">@{item.handle}</span>
                    <span className="text-gray-700 text-center">{item.desc}</span>

                    <div className="flex flex-col w-full mt-4 gap-4">
                        {item.links.map((link, index) => (
                            <Link key={index} href={link.link} target="_blank">
                                <div className="py-3 px-4 bg-white/80 text-gray-800 font-semibold rounded-xl shadow hover:scale-105 hover:shadow-lg transition text-center">
                                    {link.linktext}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
