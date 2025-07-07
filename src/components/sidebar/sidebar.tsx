"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { routes } from "./routes";
import SidebarItem from "./Sidebaritems";
import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "Privacy", icon: "/svg/privacy.svg" },
  { label: "Terms", icon: "/svg/terms.svg" },
];

const Sidebar = () => {
  const pathname = usePathname();

  // Find only the one most specific matching route
  const activeHref = [...routes]
    .sort((a, b) => b.href.length - a.href.length)
    .find((route) => pathname?.startsWith(route.href))?.href;

  return (
    <nav className="h-full text-white flex flex-col w-full justify-between pt-8 pb-12">
      <div className="flex flex-col px-4">
        {routes.map((route) => (
          <SidebarItem
            key={route.href}
            icon={route.icon}
            label={route.label}
            href={route.href}
            target="_self"
            isActive={route.href === activeHref}
          />
        ))}
      </div>

      {/* Footer Links */}
      <div className="sm:px-4 px-2 bg-golden rounded-xl mx-4 text-black font-semibold py-4">
        {footerLinks.map(({ label, icon }) => (
          <Link
            key={label}
            href=""
            className="flex items-center md:justify-between justify-center mb-3 last:mb-0"
          >
            <div className="md:flex">
              <Image
                src={icon}
                alt={label.toLowerCase()}
                width={20}
                height={20}
                className="inline-block mr-2 w-full"
              />
              <span className="relative top-[1.5px] md:block hidden">
                {label}
              </span>
            </div>
            <Image
              src="/svg/right-arrow.svg"
              alt="right-arrow"
              width={20}
              height={20}
              className="md:inline-block hidden ml-2"
            />
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Sidebar;
