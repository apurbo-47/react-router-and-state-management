import React from "react";
import PriceFeature from "./PriceFeature";

const PricingCard = ({ pricing }) => {
  const { name, price, description, features, isPopular } = pricing;
  return (
    <div className=" flex flex-col border bg-amber-600 rounded-2xl p-4 mt-20">
      {/* card header */}
      <div>
        {isPopular && (
          <span className="badge badge-xs badge-warning">Most Popular</span>
        )}

        <h2 className="text-5xl">{name}</h2>
        <h4 className="text-3xl">{price}</h4>
      </div>
      {/* card body */}
      <div className="bg-amber-400 p-4 rounded-2xl mt-10 flex-1 ">
        <p>{description}</p>
        {features.map((feature, index) => (
          <PriceFeature key={index} feature={feature}></PriceFeature>
        ))}
      </div>
      <button className="btn w-full rounded-2xl mt-4">Subscribe</button>
    </div>
  );
};

export default PricingCard;
