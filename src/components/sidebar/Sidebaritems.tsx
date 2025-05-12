import React, { FC, SVGProps } from "react";
import Link from "next/link";

interface SidebarItemProps {
  icon: FC<SVGProps<SVGSVGElement>>;
  label: string;
  href: string;
  target: string;
  isActive: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  href,
  target,
  isActive,
  onClick
}) => {
  const Icon = icon;

  return (
    <Link
      href={href}
      className={`flex items-center p-3 hover:bg-[#292720] hover:text-[#E1C258] transition-colors rounded-lg ${isActive ? "bg-[#292720] text-[#E1C258]" : ""}`}
      target={target}
      onClick={onClick}
    >
      <span className="md:hidden">
        {/* <Image src={Icon.src} height={36} width={36} className="w-6 h-6 text-[#8C734A] " alt={label} /> */}
      </span>

      <div className=" md:flex items-center space-x-2">
        <Icon className={`w-6 h-6 `} />

        {/* <Image src={Icon.src} className="w-7 h-7"  height={36} width={36} alt={label}/> */}
        <span className="text-md md:block hidden">{label}</span>
      </div>
    </Link>
  );
};

export default SidebarItem;
