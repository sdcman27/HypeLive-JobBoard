import { IHire } from "@/types/ICampaigns";
import { MoreHorizontal } from "lucide-react";
import Image from "next/image";

interface ProfileCardProps {
  avatar:string,
  category:string,
  firstName: string | null,
  lastName: string | null,
  username: string,
  phone:number | string,
  hiredDate: string,
  jobName: string
}

export default function HiresUserCard({
  avatar,
  category,
  firstName,
  lastName,
  username,
  phone,
  hiredDate,
  jobName
}: ProfileCardProps) {
  return (
    <div className="bg-[#2C2D31] rounded-xl p-6 max-w-[380px] min-w-[280px] w-full text-white shadow-md relative">
      {/* More icon */}
      <div className="absolute top-4 right-4 text-gray-400 cursor-pointer">
        <MoreHorizontal size={20} />
      </div>

      {/* Profile */}
      <div className="flex items-center space-x-4 mb-2">
        <Image
          src={avatar || "/dummy-user.avif"}
          alt="avatar"
          className="w-12 h-12 rounded-full object-cover"
          width={32}
          height={32}
        />
      </div>
        <div>
          <h2 className="text-lg font-semibold capitalize">{firstName || "N/A"} {lastName || ""}</h2>
          <p className="text-sm text-gray-400 mt-1">{category || "N/A"}</p>
        </div>

      {/* Job Info */}
      <div className="my-4">
        <div className="flex justify-between text-sm text-white mb-1">
          <span>Job Name</span>
          <span>Hired Date</span>
        </div>
        <div className="flex justify-between font-semibold text-primary text-sm">
          <span>{jobName || "N/A"}</span>
          <span>{hiredDate || "N/A"}</span>
        </div>
      </div>

      {/* Contact Info */}
      <div className="text-sm space-y-2 mt-2">
        <div className="flex items-center space-x-2">
          <Image src={"/svg/mail.svg"} alt="mail" width={18} height={18} />
          <span>{username || "N/A"}</span>
        </div>
        <div className="flex items-center space-x-2">
        <Image src={"/svg/phone.svg"} alt="mail" width={18} height={18} />

          <span>{phone || "N/A"}</span>
        </div>
      </div>
    </div>
  );
}
