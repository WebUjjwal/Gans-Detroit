"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { CiCalendarDate } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";

const EventsCardData = [
  {
    _id: 8736,
    img: "frame.png",
    title: "Legends Of The Green",
    descrip:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...",
    date: "February 22, 2025 ",
    time: "12:00 PM to 8:30 PM ET",
    location: "1290 New Baltimore, MI, USA",
  },

  {
    _id: 7567,
    img: "frame.png",
    title: "Legends Of The Green",
    descrip:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...",
    date: "February 22, 2025 ",
    time: "12:00 PM to 8:30 PM ET",
    location: "1290 New Baltimore, MI, USA",
  },

  {
    _id: 867685,
    img: "frame.png",
    title: "Legends Of The Green",
    descrip:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...",
    date: "February 22, 2025 ",
    time: "12:00 PM to 8:30 PM ET",
    location: "1290 New Baltimore, MI, USA",
  },
];

const EventsDeatilUI = () => {
  const [product, setProduct] = useState<{
    _id: number;
    img: string;
    title: string;
    descrip: string;
    date: string;
    time: string;
    location: string;
  } | null>(null);
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  useEffect(() => {
    if (slug) {
      // Find the product that matches the slug
      const foundProduct = EventsCardData.find(
        ({ _id }) => _id.toString() === slug
      );
      setProduct(foundProduct || null);
    }
  }, [slug]);

  if (!slug) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }
  return (
    <div className="_container">
      <div className="max-w-screen-lg mx-auto">
        <h2 className="h2 mb-5">{product.title}</h2>
        <div className="w-full lg:h-[1070px] md:h-[800px] h-[350px] rounded-xl overflow-hidden relative mb-5">
          <Image src={`/images/${product.img}`} fill alt="" />
        </div>

        <ul className="grid items-start md:grid-cols-2 gap-5 ">
          <li className="bg-gray-50 px-6 py-5 rounded-xl overflow-hidden">
            <h6 className="h6 mb-4">Time</h6>
            <p className="text-xs font-light flex items-center gap-[6px]">
              <i className="w-5 h-5 rounded-full flex items-center justify-center bg-gray-200 -mt-[2px]">
                <CiCalendarDate className="text-gray-800 text-base" />
              </i>
              {product.date} - {product.time && product.time}
            </p>
          </li>

          <li className="bg-gray-50 px-6 py-5 rounded-xl overflow-hidden">
            <h6 className="h6 mb-4">Location</h6>
            <p className="text-xs font-light flex items-center gap-[6px]">
              <i className="w-5 h-5 rounded-full flex items-center justify-center bg-red-100 -mt-[2px]">
                <FaLocationDot className="text-red-600" />
              </i>
              {product.location}
            </p>
          </li>
        </ul>

        <div className="mt-5 bg-gray-50 p-6 rounded-xl">
          <h6 className="h6 mb-4">Event Details</h6>
          <p>{product.descrip}</p>
        </div>
      </div>
    </div>
  );
};

export default EventsDeatilUI;
