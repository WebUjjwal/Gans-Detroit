"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CiCalendarDate } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";
import Button from "../Button/Button";

const EventCard = ({ _id, img, title, descrip, date, time, location }: any) => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate a loading delay of 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  if (isLoading) {
    return (
      <div className="p-5 rounded-xl overflow-hidden border border-gray-200 animate-pulse">
        <div className="w-full sm:h-[482px] h-[315px] bg-gray-200 rounded-xl mb-4"></div>
        <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded mb-4 w-full"></div>
        <div className="h-4 bg-gray-200 rounded mb-3 w-2/3"></div>
        <div className="h-4 bg-gray-200 rounded mb-8 w-1/2"></div>
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    );
  }

  return (
    <div className="p-5 rounded-xl overflow-hidden border border-gray-200">
      <div className="w-full sm:h-[482px] h-[315px] rounded-xl overflow-hidden relative mb-4">
        <Image src={`/images/${img}`} fill alt={title || "Event image"} />
      </div>
      <h5 className="h5 mb-4 line-clamp-1">{title}</h5>
      <p className="p font-light line-clamp-4 mb-4">{descrip}</p>
      <p className="text-xs font-light flex items-center gap-[6px] mb-3">
        <i className="w-5 h-5 rounded-full flex items-center justify-center bg-gray-200 -mt-[2px]">
          <CiCalendarDate className="text-gray-500" />
        </i>
        {date} - {time && time}
      </p>
      <p className="text-xs font-light flex items-center gap-[6px] mb-8">
        <i className="w-5 h-5 rounded-full flex items-center justify-center bg-red-100 -mt-[2px]">
          <FaLocationDot className="text-red-600" />
        </i>
        {location}
      </p>
      <Link
        href={{
          pathname: `/events/events-details`,
          query: { slug: _id }, // Pass slug as a query parameter
        }}
      >
        <Button
          cls="!w-full !border border-gray-200"
          variant="secondary"
          children="View details"
        ></Button>
      </Link>
    </div>
  );
};

export default EventCard;
