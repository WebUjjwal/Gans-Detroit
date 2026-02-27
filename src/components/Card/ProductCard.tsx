import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import Button from "../Button/Button";

const ProductCard = ({ _id, proImg, proName, thc, cbd }: any) => {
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
        <ul className="flex items-center gap-4 mb-4">
          <li className="h-6 w-12 bg-gray-200 rounded-full"></li>
          <li className="h-6 w-12 bg-gray-200 rounded-full"></li>
        </ul>
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 p-5 rounded-xl ">
      <div className="w-full md:h-[353px] h-[400px] overflow-hidden rounded-xl relative mb-4">
        <Image
          src={`/images/${proImg}`}
          fill
          className="w-full h-full object-cover"
          alt={proName || "Product image"}
        />
      </div>
      <h5 className="h5 mb-4 line-clamp-1">{proName}</h5>
      <ul className="flex items-center gap-4 mb-4">
        <li className="text-xs font-light text-[#1E429F] bg-[#E1EFFE] px-3 py-2 pb-1 rounded-full w-fit">
          {thc}
        </li>
        {cbd && (
          <li className="text-xs font-light text-[#723B13] bg-[#FDF6B2] px-3 py-2 pb-1 rounded-full w-fit">
            {cbd}
          </li>
        )}
      </ul>
      <Link href={`/products/${_id}`}>
        <Button
          variant="secondary"
          cls="!w-full !border border-gray-200 hover:border-transparent "
        >
          Product info
          {cbd && <FaArrowRightLong />}
        </Button>
      </Link>
    </div>
  );
};

export default ProductCard;
