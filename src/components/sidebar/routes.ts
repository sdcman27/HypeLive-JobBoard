// import dashboardIcon from "@/public/icons/dashboard.png";
// import settingsIcon from "@/public/icons/setting.png";
// import usersIcon from "@/public/icons/users.png";
// import payoutIcon from "@/public/icons/payout.png";
// import calendorIcon from "@/public/icons/calendar.png";
// import giftIcon from "@/public/icons/gifts.png";
// import agencyIcon from "@/public/icons/agencies.png";
// import supportsIcon from "@/public/icons/supports.png"
// import reportIcon from "@/public/icons/report.png"
import { Caravan, CircleUserRound, LayoutDashboard, Settings, Smartphone } from "lucide-react";
import { SiAdobeaudition } from "react-icons/si";
// import { StaticImageData } from "next/image";
import { FC } from "react";



export interface RouteItem {
  id: number;
  label: string;
  href: string;
  icon: FC; 
};


export const routes: RouteItem[] = [
  {
    id: 1,
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard, 
  },
  {
    id: 2,
    label: "Talent Search",
    href: "/dashboard/talent-search",
    icon: CircleUserRound,
  },
  {
    id: 3,
    label: "Auditions",
    href: "/dashboard/auditions",
    icon: SiAdobeaudition,
  },
  {
    id: 4,
    label: "Manage Campaigns",
    href: "/dashboard/manage-campaigns",
    icon: Caravan,
  },
   {
    id: 5,
    label: "SmartMatch",
    href: "/dashboard/smart-match",
    icon: Smartphone,
  },
  {
    id: 6,
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  
];
