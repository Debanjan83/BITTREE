"use client"

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Generate = () => {
    const searchParams = useSearchParams()
    const router = useRouter()
    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, setHandle] = useState(searchParams.get("handle") || "")
    const [pic, setPic] = useState("")
    const [desc, setDesc] = useState("")

    const handleChange = (index, link, linktext) => {
        setLinks((initialLinks) =>
            initialLinks.map((item, i) => (i === index ? { link, linktext } : item))
        )
    }

    const addLink = () => setLinks([...links, { link: "", linktext: "" }])

    const submitLinks = async () => {
        if (!handle || !pic || !links[0].linktext) return

        const raw = JSON.stringify({ links, handle, pic, desc })

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/add`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: raw,
            })
            const result = await res.json()
            if (result.success) {
                toast.success(result.message)
                setLinks([{ link: "", linktext: "" }])
                setPic("")
                setDesc("")
                setHandle("")
                router.push(`/${result.handle || handle}`)
            } else {
                toast.error(result.message)
            }
        } catch (error) {
            toast.error("Something went wrong")
        }
    }

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100 overflow-hidden">
            <div className="absolute top-[-60px] left-[-60px] w-56 h-56 md:w-96 md:h-96 bg-pink-300 opacity-30 rounded-full filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-[-40px] right-[-40px] w-56 h-56 md:w-96 md:h-96 bg-purple-300 opacity-30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute top-[25%] right-[-60px] w-56 h-56 md:w-96 md:h-96 bg-yellow-300 opacity-30 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>

            <div className="relative z-10 container mx-auto px-4 sm:px-8 md:px-12 py-26 md:py-0 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div className="bg-white/90 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl flex flex-col gap-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center md:text-left">
                        Create Your BitTree
                    </h1>

                    <div className="flex flex-col gap-3">
                        <h2 className="text-lg md:text-xl font-semibold text-gray-700">
                            Step 1: Claim your Handle
                        </h2>
                        <input
                            value={handle}
                            onChange={(e) => setHandle(e.target.value)}
                            placeholder="Choose a Handle"
                            className="px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                        />
                    </div>

                    <div className="flex flex-col gap-3">
                        <h2 className="text-lg md:text-xl font-semibold text-gray-700">
                            Step 2: Add Links
                        </h2>
                        {links.map((item, index) => (
                            <div key={index} className="flex flex-col sm:flex-row gap-3">
                                <input
                                    value={item.linktext}
                                    onChange={(e) => handleChange(index, item.link, e.target.value)}
                                    placeholder="Link Text"
                                    className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                                />
                                <input
                                    value={item.link}
                                    onChange={(e) => handleChange(index, e.target.value, item.linktext)}
                                    placeholder="Link URL"
                                    className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                                />
                            </div>
                        ))}
                        <button
                            onClick={addLink}
                            className="self-start mt-2 px-5 py-2 bg-gray-900 text-white font-semibold rounded-full cursor-pointer hover:bg-gray-800 transition"
                        >
                            + Add Link
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h2 className="text-lg md:text-xl font-semibold text-gray-700">
                            Step 3: Add Picture & Description
                        </h2>
                        <input
                            value={pic}
                            onChange={(e) => setPic(e.target.value)}
                            placeholder="Link to your picture"
                            className="px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                        />
                        <input
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            placeholder="Description"
                            className="px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                        />
                        <button
                            disabled={!pic || !handle || !links[0].linktext}
                            onClick={submitLinks}
                            className="mt-4 px-6 py-2 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 cursor-pointer transition disabled:bg-gray-500"
                        >
                            Create your BitTree
                        </button>
                    </div>
                </div>

                <div className="flex justify-center items-center">
                    <img
                        src="/generate.png"
                        alt="Generate Your Links"
                        className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain rounded-2xl md:rounded-3xl shadow-lg"
                    />
                </div>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Generate
