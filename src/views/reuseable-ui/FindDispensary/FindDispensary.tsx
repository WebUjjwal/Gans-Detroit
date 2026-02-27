"use client";

import React from "react";
import { useState } from "react";
import { FaAngleDown, FaAngleUp, FaLocationDot } from "react-icons/fa6";
import { IoMdCall } from "react-icons/io";
import { IoCall } from "react-icons/io5";

interface Dispensary {
  name: string;
  address: string;
  hours: string;
  phone: string;
  distance: string;
  dispensaries: string;
}

const dispensaries: Dispensary[] = [
  {
    name: "Hamtramck",
    address: "2238 Holbrook St, Hamtramck, MI 48212",
    hours: "Hours: 10am – 10pm (Daily)",
    phone: "(313) 774-0700",
    distance: "4.65 miles",
    dispensaries: "dispensaries",
  },
  {
    name: "East Lansing",
    address: "1950 Merritt Rd, East Lansing, MI 48823",
    hours: "Hours: 10am – 10pm (Daily)",
    phone: "(517) 237-3050",
    distance: "78.63 miles",
    dispensaries: "dispensaries",
  },
  {
    name: "Lincoln Park",
    address: "1504 John A Papalas Dr, Lincoln Park, MI 48146",
    hours: "Hours: 10am – 10pm (Daily)",
    phone: "(517) 237-3050",
    distance: "4.95 miles",
    dispensaries: "dispensaries",
  },
  {
    name: "Hamtramck",
    address: "2238 Holbrook St, Hamtramck, MI 48212",
    hours: "Hours: 10am – 10pm (Daily)",
    phone: "(313) 774-0700",
    distance: "4.65 miles",
    dispensaries: "dispensaries",
  },
  {
    name: "East Lansing",
    address: "1950 Merritt Rd, East Lansing, MI 48823",
    hours: "Hours: 10am – 10pm (Daily)",
    phone: "(517) 237-3050",
    distance: "78.63 miles",
    dispensaries: "dispensaries",
  },
  {
    name: "Lincoln Park",
    address: "1504 John A Papalas Dr, Lincoln Park, MI 48146",
    hours: "Hours: 10am – 10pm (Daily)",
    phone: "(517) 237-3050",
    distance: "4.95 miles",
    dispensaries: "dispensaries",
  },
];

const FindDispensary = () => {
  const [search, setSearch] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("25 mi");
  const options = ["5 mi", "10 mi", "25 mi", "50 mi"];

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row lg:h-[590px] h-full my-auto lg:gap-8 gap-4">
      {/* Sidebar */}

      <div className="w-full lg:w-1/3 h-full overflow-y-auto pb-0">
        <div className="lg:flex hidden items-center gap-2 mb-[18px] bg-white sticky top-0 pr-3">
          <input
            type="text"
            placeholder="Search address & zip code"
            className="text-gray-500 text-xs font-light border border-gray-200 py-3 px-4 w-full rounded-lg max-w-[80%] bg-gray-50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="relative w-full inline-block text-left max-w-[20%]">
            <button
              className="flex items-center justify-between w-full px-4 py-3 text-gray-500 text-xs font-light bg-gray-50 border rounded-lg    "
              onClick={() => setIsOpen(!isOpen)}
            >
              {selectedOption}

              {isOpen ? <FaAngleUp /> : <FaAngleDown />}
            </button>
            {isOpen && (
              <div className="absolute right-0 w-32 mt-2 bg-white border rounded shadow-lg z-30">
                {options.map((option, index) => (
                  <button
                    key={index}
                    className="w-full px-4 py-2 text-left text-gray-500 text-xs font-light hover:bg-gray-100"
                    onClick={() => handleSelect(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:space-y-4 space-y-3 pr-3 lg:h-full h-[550px] z-20">
          {dispensaries.map((dispensary, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:bg-gray-100"
            >
              <h2 className="h5 mb-[6px]">{dispensary.name}</h2>
              <div className="flex items-center gap-2 capitalize mb-[6px]">
                <p className="text-xs font-light">{dispensary.hours}</p>
                <p className="text-xs">{dispensary.dispensaries && "-"}</p>
                <p className="text-xs font-light">{dispensary.dispensaries}</p>
              </div>
              <p className="text-xs flex items-center gap-[6px] mb-[6px]">
                <i className="w-5 h-5 rounded-full flex items-center justify-center bg-red-100 -mt-[2px]">
                  <FaLocationDot className="text-red-600" />
                </i>
                {dispensary.address}
              </p>
              <p className="text-xs flex items-center gap-[6px] mb-[6px]">
                <i className="w-5 h-5 rounded-full flex items-center justify-center bg-gray-200 -mt-[2px]">
                  <IoCall className="text-gray-500" />
                </i>
                {dispensary.phone}
              </p>
              <div className="w-full flex items-center justify-end">
                <p className="text-xs font-light w-fit text-black px-3 pt-2 pb-1 rounded-lg bg-gray-200">
                  {dispensary.distance}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full lg:w-2/3 max-lg:h-[514px] bg-gray-200 grayscale">
        <div className="h-full w-full relative">
          <iframe
            title="Map"
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m0"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <div className="lg:hidden block mb-2 bg-white sticky top-0">
        <input
          type="text"
          placeholder="Search address & zip code"
          className="text-gray-500 text-xs font-light border border-gray-200 py-3 px-4 w-full rounded-lg mb-3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="relative w-full inline-block text-left">
          <button
            className="flex items-center justify-between w-full px-4 py-3 text-gray-500 text-xs font-light bg-white border rounded-lg    "
            onClick={() => setIsOpen(!isOpen)}
          >
            {selectedOption}

            {isOpen ? <FaAngleUp /> : <FaAngleDown />}
          </button>
          {isOpen && (
            <div className="absolute left-0 w-full mt-2 bg-white border rounded shadow-lg z-30">
              {options.map((option, index) => (
                <button
                  key={index}
                  className="w-full px-4 py-2 text-left text-gray-500 text-xs font-light hover:bg-gray-100"
                  onClick={() => handleSelect(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindDispensary;
