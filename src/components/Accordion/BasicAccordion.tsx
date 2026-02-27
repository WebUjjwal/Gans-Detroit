"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

interface AccordionItem {
  title: string;
  description: string;
}

export default function BasicAccordion({
  dataArr,
}: {
  dataArr: AccordionItem[];
}) {
  const [isOpen, setIsOpen] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setIsOpen((prevIdx) => (prevIdx === idx ? null : idx));
  };

  return (
    <div className="w-full max-w-4xl mx-aut p-3">
      {dataArr.map((item, idx) => (
        <div key={idx} className="border-b border-gray-500/50 py-3">
          <button
            onClick={() => toggleAccordion(idx)}
            className={`flex h-full w-full items-center justify-between transition-all ${
              isOpen === idx ? "font-semibold" : "font-medium"
            }`}
          >
            <span>{item.title}</span>
            {isOpen === idx ? (
              <FaChevronDown className="rotate-180 transition-all" />
            ) : (
              <FaChevronDown className="transition-all" />
            )}
          </button>
          <div
            className={`grid text-gray-500 transition-all duration-300 ease-in-out ${
              isOpen === idx
                ? "grid-rows-[1fr] pb-1 pt-3 opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden pr-4 text-sm">
              {item.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
