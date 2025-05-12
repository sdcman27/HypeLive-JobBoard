"use client"
import React from "react";
import { routes } from "./routes";
import SidebarItem from "./Sidebaritems";
import Link from "next/link";
import Image from "next/image";

const Sidebar = () => {
  const [activeRoute, setActiveRoute] = React.useState<string | null>(null);

  React.useEffect(() => {
    const storedRoute = sessionStorage.getItem("activeRoute");
    if (storedRoute) {
      setActiveRoute(storedRoute);
    }
  }, [activeRoute]);

  const setSidebar = (link: string) => {
    sessionStorage.setItem("activeRoute", link);
    setActiveRoute(link);

  }
  return (
    <nav className="h-full text-white flex flex-col w-full justify-between pt-8 pb-12">
      <div className="flex flex-col px-4">
        {routes.map((route) => (
          <SidebarItem
            key={route.href}
            icon={route.icon}
            label={route.label}
            href={route.href}
            target={route.label === "Support" ? "_self" : "_self"}
            isActive={activeRoute === route.href}
            onClick={() => setSidebar(route.href)}
          />
        ))}
      </div>
      <div className="sm:px-4 px-1 bg-[#E1C258] rounded-xl mx-4 text-black font-semibold py-4">
        <Link href={""} className="flex items-center md:justify-between justify-center mb-3">
          <div className="md:flex">
            <Image src={"/svg/privacy.svg"} alt="privacy" width={20} height={20} className="inline-block mr-2 w-full" />
            <span className="relative top-[1.5px] md:block hidden">Privacy</span>
          </div>
          <Image src={"/svg/right-arrow.svg"} alt="right-arrow" width={20} height={20} className="md:inline-block hidden ml-2" />

        </Link>
        <Link href={""} className="flex items-center md:justify-between justify-center mb-3">
          <div className="md:flex">
            <Image src={"/svg/terms.svg"} alt="terms" width={20} height={20} className="inline-block mr-2 w-full" />
            <span className="relative top-[1.5px] md:block hidden">Terms</span>
          </div>
          <Image src={"/svg/right-arrow.svg"} alt="right-arrow" width={20} height={20} className="md:inline-block hidden ml-2" />
        </Link>

      </div>
    </nav>
  );
};

export default Sidebar;
