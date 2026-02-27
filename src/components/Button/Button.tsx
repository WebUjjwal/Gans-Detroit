import React from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "danger" | "outline";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  cls?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  onClick,
  disabled = false,
  cls,
}) => {
  const baseClasses =
    "text-xs md:text-base w-full md:w-auto px-4 py-2.5 rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2";
  const variantClasses = {
    primary: "bg-[#FF8A4C] text-white hover:bg-[#f57836]",
    secondary:
      "px-6 md:py-[14px] py-3 font-medium bg-white rounded-full md:text-base text-gray-800 text-xs hover:bg-[#FF8A4C] hover:text-white transition-all ",
    danger: "bg-red-600 text-white hover:bg-red-700",
    outline:
      "font-light text-base border border-gray-200 py-[14px] px-6 rounded-full hover:bg-[#FF8A4C] hover:text-white transition-all hover:border-transparent",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${cls}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
