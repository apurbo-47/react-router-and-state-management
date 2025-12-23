import React, { use } from "react";
import PricingCard from "../pricingCard/pricingCard";

const PricingOptions = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);

  return (
    <div>
      <h2 className="text-5xl mt-20 text-center text-[blue] ">
        Get Our Membership
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mx-2">
        {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing}></PricingCard>
        ))}
      </div>
    </div>
  );
};

export default PricingOptions;
