"use client";

import { useState } from "react";
import Checkbox from "../../components/Inputs/Checkbox";
import ProductCard from "../../components/Card/ProductCard";

const ProductsUI = () => {
  const [selectedValue, setSelectedValue] = useState<string | null>('all');

  const options = [
    { label: "All", value: "all" },
    { label: "Strains", value: "strains" },
    { label: "Pre-Rolls", value: "pre-rolls" },
    { label: "CBD", value: "cbd" },
  ];
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(e.target.value); 
  };
  return (
    <div className="_container pt-6 md:pt-16 pb-5 md:pb-10">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-[14px]">
          <h1 className="h2 text-center">Product Name [Categories ]</h1>
          <p className="p text-center">
            Research-driven, locally grown, and made with care. Our incredible
            strains are the result of years of expert pheno-hunting and
            meticulous selection. Everyone deserves high-quality, no-nonsense
            cannabis.
          </p>
        </div>
        <div className="flex items-center gap-5 justify-center my-10">
          {options.map((el, i) => (
            <Checkbox
              key={i}
              label={el.label}
              className="text-[#4B5563]"
              value={el.value}
              checked={selectedValue === el.value}
              onChange={handleChange}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-5">
        {ProductCardData.map(({ _id, proImg, proName, thc, cbd }) => (
          <ProductCard
            _id={_id}
            proImg={proImg}
            proName={proName}
            thc={thc}
            cbd={cbd}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductsUI;

const ProductCardData = [
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-2.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },

  {
    _id: 378783,
    proImg: "pro-2.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
  },
  {
    _id: 378783,
    proImg: "pro-1.png",
    proName: "Water Melon Suger",
    thc: "THC - 75%",
    cbd: "CBD - 75%",
  },
];
