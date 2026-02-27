"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const PremiumCard = ({ icon, tittle, descrip }: any) => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate a loading delay of 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  if (isLoading) {
    return (
      <div className="border border-gray-200 rounded-3xl py-5 px-4 bg-white animate-pulse">
        <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
        <div className="h-6 bg-gray-200 rounded mb-3 w-2/3"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 rounded-3xl py-5 px-4 bg-white hover:bg-gray-100 transition-all h-full">
      <Image
        src={`/images/${icon}`}
        height={48}
        width={48}
        alt={tittle || "Icon"}
      />
      <h5 className="h5 my-3">{tittle}</h5>
      <p className="p font-light">{descrip}</p>
    </div>
  );
};

export default PremiumCard;
