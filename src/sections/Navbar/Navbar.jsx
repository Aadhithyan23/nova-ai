"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    return (

        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">

            <nav className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

                {/* Logo */}
                <h2 className="text-3xl font-bold text-white">
                    Nova AI
                </h2>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-10 text-white">

                    <li className="cursor-pointer hover:text-blue-400 transition">
                        Features
                    </li>

                    <li className="cursor-pointer hover:text-blue-400 transition">
                        Solutions
                    </li>

                    <li className="cursor-pointer hover:text-blue-400 transition">
                        Pricing
                    </li>

                </ul>

                {/* Desktop Button */}
                {/* <button className="hidden md:block bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-full text-white hover:scale-105 active:scale-95">

                    Get Started

                </button> */}
                <PrimaryButton className={`hidden md:block py-3`}>Get Started</PrimaryButton>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white"
                >

                    {isOpen ? <X size={34} /> : <Menu size={34} />}

                </button>

            </nav>

            {/* Mobile Menu */}
            {isOpen && (

                <div className="md:hidden px-5 pb-6">

                    <ul className="flex flex-col gap-6 text-white text-lg pt-4">

                        <li className="cursor-pointer hover:text-blue-400 transition">
                            Features
                        </li>

                        <li className="cursor-pointer hover:text-blue-400 transition">
                            Solutions
                        </li>

                        <li className="cursor-pointer hover:text-blue-400 transition">
                            Pricing
                        </li>

                        <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-full text-white mt-4">

                            Get Started

                        </button>

                    </ul>

                </div>

            )}

        </header>
    );
};

export default Navbar;