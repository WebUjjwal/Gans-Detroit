"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

const Footer = () => {
  const pathname = usePathname();
  if (pathname === "/age-gate") {
    return null;
  }
  return (
    <div className="border-t">
      <div className="max-w-4xl mx-auto py-5 md:py-10">
        <div className="flex flex-col items-center justify-center gap-2 md:gap-5">
          <Link href="/">
            <Image src={"/images/logo.svg"} alt="" width={197} height={97} />
          </Link>
          <h5 className="text-xs md:h5 text-center max-w-3xl mb-1 md:mb-5">
            Unlock seamless operations with a POS system designed to enhance
            productivity, delight customers, and keep your team motivated.
          </h5>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 md:mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex  items-center justify-center">
                <HiMail />
              </div>
              <Link
                href="mailto:info@gansdetoitcannabis.com"
                className="p hover:text-[#ff8a4c] transition-all"
              >
                info@gansdetoitcannabis.com
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex  items-center justify-center">
                <FaPhoneAlt />
              </div>
              <Link
                href="tel:2484807003"
                className="p hover:text-[#ff8a4c] transition-all"
              >
                248-480-7003
              </Link>
            </div>
          </div>
          <ul className="flex flex-col md:flex-row items-center gap-4 md:gap-9 p">
            {navs.map((el, i) => (
              <Link href={el.url} key={i}>
                <li className="cursor-pointer hover:text-[#ff8a4c] transition-all">
                  {el.title}
                </li>
              </Link>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="_container">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between py-4 gap-5">
            <p className="p text-center">
              <Link href={`/terms-of-conditions`} className="hover:underline">
                Terms & Conditions
              </Link>{" "}
              |{" "}
              <Link href={`/privacy-policy`} className="hover:underline">
                Privacy Policy
              </Link>
            </p>
            <p className="p text-center">
              Payments by
              <Link
                href={`https://neutrix.co/`}
                target="_blank"
                className="hover:underline font-semibold ms-1"
              >
                Neutrix Payment
              </Link>{" "}
              | Powered by
              <Link
                href={`https://www.neutrix.systems/`}
                target="_blank"
                className="hover:underline font-semibold ms-1"
              >
                Neutrix System
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;

const navs = [
  {
    id: 1,
    title: "Home",
    url: "/",
  },
  {
    id: 2,
    title: "Our Story",
    url: "/our-story",
  },
  {
    id: 3,
    title: "Products",
    url: "/products",
  },
  {
    id: 4,
    title: "Find Us",
    url: "/find-us",
  },
  {
    id: 5,
    title: "Events",
    url: "/events",
  },
  {
    id: 6,
    title: "Contact Us",
    url: "/contact",
  },
];
