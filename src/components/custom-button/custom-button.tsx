// "use client";

// import React from "react";

// interface CustomButtonProps {
//   label: string;
//   onClick?: () => void;
//   className?: string;
// }

// const CustomButton: React.FC<CustomButtonProps> = ({
//   label,
//   onClick,
//   className = "",
// }) => {
//   return (
//     <button
//       onClick={onClick}
//       className={`border border-white/10 px-4 py-2 rounded-lg text-sm text-white ${className}`}
//     >
//       {label}
//     </button>
//   );
// };

// export default CustomButton;

import React from "react";
import clsx from "clsx";

interface CustomButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "border border-white/10 px-4 py-2 rounded-lg text-sm text-white transition hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
    >
      {label}
    </button>
  );
};

export default CustomButton;
