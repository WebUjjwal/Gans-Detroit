"use client";

import { FaCheck } from "react-icons/fa6";

interface Props extends React.HTMLAttributes<HTMLInputElement> {
  label: string;
  value?: any;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

const Checkbox: React.FC<Props> = ({
  label,
  checked = false,
  onChange,
  ...props
}) => (
  <label
    className={`w-max relative flex items-center cursor-pointer ${props.className}`}
  >
    <input
      {...props}
      type="checkbox"
      checked={checked}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        onChange && onChange(e)
      }
      className="!cursor-pointer peer relative h-5 w-5 appearance-none rounded transition-all border-2 checked:border-black checked:bg-black"
    />
    <span className="absolute left-1 text-white transition-opacity opacity-0 pointer-events-none peer-checked:opacity-100">
      <FaCheck size={14} className="" />
    </span>
    <span className="text-sm text-secondary_text font-[300] ml-2">
      {label}
    </span>
  </label>
);

export default Checkbox;
