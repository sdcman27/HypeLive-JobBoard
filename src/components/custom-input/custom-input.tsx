import Image from "next/image";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  icon?: string;
  alt?: string;
  secondary?: boolean;
  label?: string;
  highlightBorder?: boolean;
}

const CustomInput: React.FC<InputProps> = ({
  label,
  secondary,
  error,
  icon,
  alt,
  highlightBorder,
  ...props
}) => {
  return (
    <div className="w-full h-fit">
      {label && <label className="text-white mb-1 block">{label}</label>}

      <div className="relative">
        <input
          className={`w-full px-3 py-2 ${
            label ? "mt-1.5" : ""
          } h-[52px] rounded-lg capitalize bg-transparent text-white focus:outline-none focus:ring-0
            ${icon ? "pr-10" : ""}
            border
            ${
              error
                ? "border-red-500"
                : highlightBorder
                ? "border-[#E1C258]"
                : secondary
                ? "border-secondary"
                : "border-primary"
            }`}
          {...props}
        />

        {icon && (
          <Image
            src={icon}
            alt={alt || "icon"}
            width={25}
            height={20}
            priority
            className="absolute top-1/2 right-3 -translate-y-1/2"
          />
        )}
      </div>

      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
