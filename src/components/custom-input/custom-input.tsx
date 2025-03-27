import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {

  error?: string;
  icon?: React.ReactNode;
}

const CustomInput: React.FC<InputProps> = ({ error, icon, ...props }) => {
  return (
    <div className="w-full h-fit">
      

      <div className="relative">
        {icon && (
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
            {icon}
          </span>
        )}

        <input
          className={`w-full px-3 py-2 border border-primary !rounded-lg focus:outline-none
            ${error ? "border-red-500 focus:ring-red-300" : ""}
            ${icon ? "pl-10" : ""}`}
          {...props}
        />
      </div>

      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
