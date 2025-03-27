"use client"
import React from "react";
import { routes } from "./routes";
import SidebarItem from "./Sidebaritems";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <nav className="h-full text-white border-r border-[#515151] flex flex-col w-full justify-between pt-8 pb-12">
      <div className="flex flex-col ">
        {routes.map((route) => (
          <SidebarItem
            key={route.href}
            icon={route.icon}
            label={route.label}
            href={route.href}
            target={route.label === "Support" ? "_self" : "_self"}
            isActive={pathname === route.href}
          />
        ))}
      </div>
      <div className="px-4">
        <Link href={""} className="block mb-3">Privacy</Link>
        <Link href={""}>Terms</Link>

      </div>
    </nav>
  );
};

export default Sidebar;
