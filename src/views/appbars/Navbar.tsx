"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaBars, FaMapMarkerAlt } from "react-icons/fa";
import { IoCloseOutline } from "react-icons/io5";
import Button from "../../components/Button/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {};

const Navbar = (props: Props) => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }

    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div
      className={`border-b sticky top-0 z-50 bg-white transition-all ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="_container py-3 md:py-5">
        <div className="flex items-center justify-between">
          <Link href={"/"}>
            <Image
              src={"/images/logo.svg"}
              alt=""
              width={0}
              height={0}
              sizes="100vw"
              className="w-[72px] md:w-[99px] h-[36px] md:h-[49px]"
            />
          </Link>
          <ul className="hidden lg:flex items-center gap-9 p">
            {navs.map((el, i) => (
              <Link href={el.url} key={i}>
                <li
                  className={`cursor-pointer hover:text-[#FF8A4C] ${
                    pathname === el.url ? "text-[#FF8A4C]" : ""
                  }`}
                >
                  {el.title}
                </li>
              </Link>
            ))}
          </ul>
          <div className="lg:hidden" onClick={toggleMenu}>
            <FaBars size={25} />
          </div>
          {/* Mobile Menu */}
          <div
            className={`fixed top-0 left-0 h-screen w-full bg-white transform ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            } transition-transform duration-300 ease-in-out z-50 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between px-4 py-4 mb-6">
                <h3 className="h3">Menu</h3>
                <IoCloseOutline
                  size={30}
                  className="cursor-pointer"
                  onClick={toggleMenu}
                />
              </div>
              <ul className="flex flex-col justify-center items-center px-4 text-base">
                {navs.map((el, i) => (
                  <Link
                    className="w-full hover:bg-gray-100 transition-all py-4 border-b border-gray-100"
                    href={el.url}
                    key={i}
                  >
                    <li
                      className={`cursor-pointer w-full text-center ${
                        pathname === el.url ? "text-[#FF8A4C]" : ""
                      }`}
                      onClick={toggleMenu}
                    >
                      {el.title}
                    </li>
                  </Link>
                ))}
              </ul>
            </div>
            <div className="space-y-4 pb-6 px-3">
              <Button
                cls="!border !border-gray-200 hover:border-transparent !w-full"
                variant="outline"
              >
                Learn More
              </Button>
              <Button
                cls="!border !border-gray-200 hover:border-transparent !w-full"
                variant="outline"
              >
                <FaMapMarkerAlt size={16} />
                Find Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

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
    title: "Blogs",
    url: "/blogs",
  },
  {
    id: 7,
    title: "Contact Us",
    url: "/contact",
  },
];
