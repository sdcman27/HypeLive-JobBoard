import React from "react";

interface SelectDropdownProps {
  name: string;
  id: string;
  options: { value: string; label: string,key:string }[];
  className?: string;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SelectDropdown: React.FC<SelectDropdownProps> = ({
  name,
  id,
  options,
  className = "",
  onChange,
}) => {
  return (
    <select
      name={name}
      id={id}
      className={`w-full h-full w-[195px] border border-primary !rounded-md focus:outline-none py-2 px-2 cursor-pointer ${className}`}
      onChange={onChange}
    >
      {options.map((option) => (
        <option className="bg-black" key={option.key} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default SelectDropdown;
