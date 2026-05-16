import React from "react";
import { statsData } from "@/data/statsData";
import StatsCard from "@/components/ui/cards/StatsCard";

const Stats = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">
        {/* ----Section Header ---- */}
        <div className="text-center mb-16">

          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-4">Performance</p>

          <h2 className="text-4xl sm:text-5xl font-bold">
            Trusted By Modern Teams
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-8">
            Businesses around the world use Nova AI
            to automate operations and scale faster
            with intelligent systems.
          </p>

        </div>

        {/* ---- Stats Grid ---- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {statsData.map((stat) => (
            <StatsCard key={stat.id} value={stat.number} label={stat.label} />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Stats;