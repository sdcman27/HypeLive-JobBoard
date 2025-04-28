import Image from "next/image";
import React from "react";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  icon?: string;
  alt?: string;
  secondary?: boolean;
}

const CustomTextArea: React.FC<TextAreaProps> = ({ secondary, error, icon, alt, ...props }) => {
  return (
    <div className="w-full h-fit">
      <div className="relative">
        {icon && (
          <Image
            src={icon}
            alt={alt || "icon"}
            width={22}
            height={22}
            priority
            className="absolute top-4 left-2 text-gray-500"
          />
        )}

        <textarea
          className={`w-full px-3 py-2 border ${secondary ? "border-secondary" :"border-primary"} !rounded-lg focus:outline-none resize-none
            ${error ? "border-red-500 focus:ring-red-300" : ""}
            ${icon ? "pl-9" : ""}`}            
          {...props}
        />
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default CustomTextArea;
