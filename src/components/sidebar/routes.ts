
import {  LayoutDashboard, MessageCircle } from "lucide-react";
import {UserIcon, AuditionIcon, ManageCampaignsIcon, SettingIcon, SmartMatchIcon } from "@/assets/svgs/index"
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
    icon: UserIcon,
  },
  {
    id: 3,
    label: "Auditions",
    href: "/dashboard/auditions",
    icon: AuditionIcon,
  },
  {
    id: 4,
    label: "Manage Campaigns",
    href: "/dashboard/manage-campaigns",
    icon: ManageCampaignsIcon,
  },
   {
    id: 5,
    label: "SmartMatch",
    href: "/dashboard/smart-match",
    icon: SmartMatchIcon,
  },
   {
    id: 6,
    label: "Message",
    href: "/dashboard/message",
    icon: MessageCircle,
  },
  {
    id: 7,
    label: "Settings",
    href: "/dashboard/settings",
    icon: SettingIcon,
  },
  
];
