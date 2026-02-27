"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button/Button";

const FeaturesCard = ({ proImg, proName, proDescrip }: any) => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate a loading delay of 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  if (isLoading) {
    return (
      <div className="border border-gray-200 p-5 rounded-xl animate-pulse">
        <div className="w-full md:h-[353px] h-[400px] bg-gray-200 rounded-xl mb-4"></div>
        <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded mb-6 w-full"></div>
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 p-5 rounded-xl">
      <div className="w-full md:h-[353px] h-[400px] overflow-hidden rounded-xl relative mb-4">
        <Image
          src={`/images/${proImg}`}
          fill
          className="w-full h-full object-cover"
          alt={proName || "Feature image"}
        />
      </div>
      <h5 className="h5 mb-4 line-clamp-2">{proName}</h5>
      <p className="p font-light mb-6">{proDescrip}</p>

      <Link href="/products" className="w-full inline-flex">
        <Button
          cls="!w-full !border border-gray-200 hover:border-transparent transition-all"
          variant="secondary"
          children="Learn more"
        ></Button>
      </Link>
    </div>
  );
};

export default FeaturesCard;
