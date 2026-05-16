import React from "react";

const StatsCard = ({ value, label }) => {
  return (

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-md hover:border-blue-500/30 transition duration-500">

      <h3 className="text-4xl font-bold text-blue-400 mb-4">
        {value}
      </h3>

      <p className="text-gray-400 text-lg">
        {label}
      </p>

    </div>
  );
};

export default StatsCard;