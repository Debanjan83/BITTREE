"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const Navbar = () => {
    const pathname = usePathname()
    const showNavbar = ["/", "/generate"].includes(pathname)
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            {showNavbar && (
                <nav className="fixed top-6 right-1/2 translate-x-1/2 z-50 w-[90%] md:w-[80%] bg-white/70 backdrop-blur-lg shadow-lg rounded-full px-6 py-3 flex items-center justify-between border border-gray-200">
                    <Link href="/">
                        <img
                            className="h-8 hover:scale-110 transition-transform"
                            src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
                            alt="logo"
                        />
                    </Link>

                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {isOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-11/12 bg-white/90 backdrop-blur-md shadow-lg rounded-xl p-4 md:hidden">
                        </div>
                    )}
                </nav>
            )}
        </>
    )
}

export default Navbar
