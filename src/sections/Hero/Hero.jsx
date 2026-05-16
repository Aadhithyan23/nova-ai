"use client";
import HeroScene from "@/components/three/HeroScene";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import SecondaryButton from "@/components/ui/buttons/SecondaryButton";
import gsap from "gsap";
import React, { useEffect, useRef } from "react";

const Hero = () => {

    const headingRef = useRef(null);
    const textRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {

        gsap.from(headingRef.current, {
            opacity: 0,
            y: 100,
            duration: 1
        })

        gsap.from(textRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.3,
        });

        gsap.from(buttonRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.6,
        });

    }, []);

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-32">

            {/* Background Glow */}
            <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full" />

            <div className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-500/20 blur-[120px] rounded-full" />

            <div className="max-w-7xl mx-auto w-full relative z-10">

                <div className="grid lg:grid-cols-2 items-center gap-16">

                    {/* LEFT CONTENT */}
                    <div>

                        <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-6">

                            AI Powered Platform

                        </p>

                        <h1
                            ref={headingRef}
                            className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight"
                        >

                            Build Smarter <br />

                            <span className="text-blue-400">
                                AI Workflows
                            </span>

                        </h1>

                        <p
                            ref={textRef}
                            className="text-gray-400 text-lg leading-8 mt-8 max-w-xl"
                        >

                            Nova AI helps businesses automate operations,
                            generate insights, and scale productivity using
                            next-generation AI-powered systems.

                        </p>

                        {/* Buttons */}
                        <div
                            ref={buttonRef}
                            className="flex flex-col sm:flex-row gap-6 mt-10"
                        >
                            <PrimaryButton className={`py-4`}>Try Nova AI</PrimaryButton>
                            <SecondaryButton>Learn More</SecondaryButton>
                        </div>

                    </div>

                    {/* RIGHT 3D SECTION */}
                    <div className="relative">

                        <HeroScene />

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;