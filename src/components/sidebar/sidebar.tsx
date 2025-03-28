"use client"
import React from "react";
import { routes } from "./routes";
import SidebarItem from "./Sidebaritems";
import Link from "next/link";

const Sidebar = () => {
  const [activeRoute, setActiveRoute] = React.useState<string | null>(null);

  React.useEffect(() => {
    const storedRoute = sessionStorage.getItem("activeRoute");
    if (storedRoute) {
      setActiveRoute(storedRoute);
    }
  }, [activeRoute]);

  const setSidebar = (link:string)=>{
    sessionStorage.setItem("activeRoute", link);
    setActiveRoute(link);
    
  }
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
            isActive={activeRoute === route.href}
            onClick={()=>setSidebar(route.href)}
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
