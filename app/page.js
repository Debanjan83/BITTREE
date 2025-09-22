"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const [text, setText] = useState("")

  const createTree = () => {
    if (text.trim() !== "") router.push(`/generate?handle=${text}`)
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-pink-300 opacity-30 rounded-full filter blur-3xl animate-blob"></div>
      <div className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-green-300 opacity-30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-[20%] right-[-120px] w-96 h-96 bg-yellow-300 opacity-30 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>

      <section className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center min-h-screen px-6 md:px-16 py-32 gap-10 bg-gradient-to-br from-green-800 via-green-700 to-green-900">
        <div className="flex flex-col justify-center pl-10 text-white">
          <p className="font-extrabold text-5xl md:text-7xl leading-tight">Everything you</p>
          <p className="font-extrabold text-5xl md:text-7xl leading-tight">are. In one,</p>
          <p className="font-extrabold text-5xl md:text-7xl leading-tight">simple link in bio.</p>
          <p className="mt-4 text-lg md:text-xl text-gray-100 max-w-lg italic">
            Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter your Handle"
              className="flex-1 px-4 py-3 rounded-full border border-white focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
            <button
              onClick={createTree}
              className="px-6 py-3 rounded-full bg-pink-400 hover:bg-pink-500 font-semibold transition cursor-pointer"
            >
              Claim your Bittree
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <img
            className="w-full max-w-md rounded-3xl shadow-xl mt-10 md:mt-0"
            src="/home.png"
            alt="homepage image"
          />
        </div>
      </section>
    </main>
  );
}
