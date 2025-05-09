import Image from "next/image";

interface profileProp{
  avatar?: string,
  category?: string,
  firstName?: string,
  lastName?:string
}
export default function SettingProfileCard({avatar, category, firstName, lastName }:profileProp) {

    return (
      <div className="max-w-[250px] min-w-[230] w-full bg-[#2C2D31] text-white rounded-2xl pb-4 h-auto">
        <div className="flex flex-col items-center p-6">
          <Image
            src={avatar || "dummy-user.avif"}
            width={60}
            height={60}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <h2 className="mt-4 text-xl font-semibold tracking-wider text-primary">
            {firstName || ""} {lastName || ""} {!firstName && !lastName ? "N/A":""}
          </h2>
          <p className="text-sm mt-1">{category || "N/A"}</p>
        </div>
  
        <div className="divide-y divide-[#414245]">
          <div className="flex justify-between py-3 px-6">
            <span className="text-sm">Average Pay</span>
            <span className="text-sm font-semibold text-primary">
              $ 32 / hr
            </span>
          </div>
          <div className="flex justify-between py-3 px-6">
            <span className="text-sm">Total hires</span>
            <span className="text-sm font-semibold text-primary">26</span>
          </div>
          <div className="flex justify-between py-3 px-6">
            <span className="text-sm">Total Spent</span>
            <span className="text-sm font-semibold text-primary">
              $ 74267.80
            </span>
          </div>
        </div>
      </div>
    );
  }
  