"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type Props = {};

const AgeGate = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate a loading delay of 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  if (isLoading) {
    return (
      <div className="md:h-[calc(100vh-0px)] h-[100vh] flex justify-center items-center bg-[#6B7280]">
        <div className="md:w-[654px] w-[294px] rounded-[24px] bg-[#FCFCFC] py-[30px] px-[36px] animate-pulse">
          <div className="mx-auto md:mx-0 h-[49px] w-[99px] bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded mb-6 w-3/4 mx-auto md:mx-0"></div>
          <div className="my-6 flex md:items-center md:gap-[25px] gap-2 flex-col md:flex-row">
            <div className="h-[52px] w-full md:w-[180px] bg-gray-200 rounded"></div>
            <div className="h-[52px] w-full md:w-[180px] bg-gray-200 rounded"></div>
          </div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto md:mx-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="md:h-[calc(100vh-0px)] h-[100vh] flex justify-center items-center bg-[#6B7280]">
      <div className="md:w-[654px] w-[294px] rounded-[24px] bg-[#FCFCFC] py-[30px] px-[36px]">
        <Image
          src={"/images/logo.svg"}
          className="mx-auto md:mx-0"
          width={99}
          height={49}
          alt="Logo"
        />
        <p className="p text-[#262338] md:mt-4 mt-3 text-center md:text-start md:w-[70%]">
          Are you at least 21 years old or a valid Medical patient?
        </p>
        <div className="my-3 md:my-[25px] flex md:items-center md:gap-[25px] gap-2 flex-col md:flex-row">
          <Link
            href={"/"}
            className="px-6 py-3.5 rounded-lg bg-orange-400 hover:bg-orange-600 duration-300 text-white"
          >
            I'm 21 or Older
          </Link>
          <button
            type="button"
            className="px-6 py-3.5 rounded-lg border border-gray-200 hover:bg-gray-100 hover:border-gray-500 duration-300"
          >
            I'm under 21
          </button>
        </div>
        <p className="p text-black text-center md:text-start">
          You must verify that you are 21 years of age or older to enter this
          site.
        </p>
      </div>
    </div>
  );
};

export default AgeGate;
