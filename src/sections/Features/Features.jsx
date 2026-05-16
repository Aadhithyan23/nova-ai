"use client";

import React, { useEffect, useRef } from "react";
import { featuresData } from "@/data/featureData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FeatureCard from "@/components/ui/cards/FeatureCard";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {

    const sectionRef = useRef(null)

    useEffect(() => {

        const cards = document.querySelectorAll(".feature-card");

        gsap.fromTo(cards,

            {
                opacity: 0,
                y: 30,
            },

            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.15,
                ease: "expo.out",

                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    toggleActions: "play none none none",
                },
            }
        );

        ScrollTrigger.refresh();

    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">

            <div className="max-w-7xl mx-auto">

                {/* ---- Section Header ---- */}
                <div className="text-center mb-16">

                    <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-4">
                        Features
                    </p>

                    <h2 className="text-4xl sm:text-5xl font-bold">
                        Powerful AI Solutions
                    </h2>

                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-8">
                        Nova AI helps businesses streamline workflows,
                        automate tasks, and unlock powerful insights
                        through intelligent AI-driven systems.
                    </p>

                </div>

                {/* ---- Feature Cards ---- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {featuresData.map((feature) => {

                        const Icon = feature.icon;

                        return (
                            <FeatureCard
                                key={feature.id}
                                Icon={Icon}
                                title={feature.title}
                                description={feature.description}
                            />
                        );
                    })}

                </div>

            </div>

        </section>
    );
};

export default Features;