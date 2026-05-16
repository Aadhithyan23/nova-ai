import React from "react";

const FeatureCard = ({ Icon, title, description }) => {
  return (

    <div className="feature-card bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:scale-[1.02] hover:border-blue-500/30 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition duration-500 ease-out">

      <Icon
        size={50}
        className="text-blue-400 mb-6"
      />

      <h3 className="text-2xl font-semibold mb-4">
        {title}
      </h3>

      <p className="text-gray-400 leading-7">
        {description}
      </p>

    </div>
  );
};

export default FeatureCard;