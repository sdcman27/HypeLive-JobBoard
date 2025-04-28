import Image from "next/image";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {

  error?: string;
  icon?: string;
  alt?:string
  secondary?:boolean
}

const CustomInput: React.FC<InputProps> = ({ secondary,error, icon,alt, ...props }) => {
  return (
    <div className="w-full h-fit">
      

      <div className="relative">
        {icon && 
          <Image src={icon} alt={alt || "image"} width={22} height={22} priority className="absolute inset-y-0 left-2 top-[15px] flex items-center text-gray-500" />
           
        }

        <input
          className={`w-full px-3 py-2 border ${secondary ? "border-secondary" :"border-primary"}  h-[52px] !rounded-lg focus:outline-none capitalize
            ${error ? "border-red-500 focus:ring-red-300" : ""}
            ${icon ? "pl-9" : ""}`}
          {...props}
        />
      </div>

      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
