import { useTalentHubDashboardCounts } from "@/lib/hooks/useSettings";
import Image from "next/image";

// interface profileProp{
//   avatar?: string,
//   category?: string,
//   firstName?: string,
//   lastName?:string
// }
export default function SettingProfileCard() {
    const {data, isLoading, isError} = useTalentHubDashboardCounts();
    console.log("count data", data);
    if(isLoading) {
        return (
            <div className="p-4 max-w-[250px] min-w-[230] w-full">
                Loading...
            </div>
        );
    }
    if(isError || !data) {
        return (
            <div className="mt-4 text-red-600">Something went wrong while fetching your profile. Please try again later.</div>
        );
    }

    return (
      <div className="sm:max-w-[250px] max-w-full min-w-[230] w-full bg-[#2C2D31] text-white rounded-2xl pb-4 h-auto">
        <div className="flex flex-col items-center p-6">
          <Image
            src={data?.avatar || "dummy-user.avif"}
            width={60}
            height={60}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <h2 className="mt-4 text-xl font-semibold tracking-wider text-primary">
            {data?.fullName || "N/A"}
          </h2>
          <p className="text-sm mt-1">{data?.category || "N/A"}</p>
        </div>
  
        <div className="divide-y divide-[#414245]">
          <div className="flex justify-between py-3 px-6">
            <span className="text-sm">Average Pay</span>
            <span className="text-sm font-semibold text-primary">
              $ {data?.averagePay} / hr
            </span>
          </div>
          <div className="flex justify-between py-3 px-6">
            <span className="text-sm">Total hires</span>
            <span className="text-sm font-semibold text-primary">{data?.totalHires}</span>
          </div>
          <div className="flex justify-between py-3 px-6">
            <span className="text-sm">Total Spent</span>
            <span className="text-sm font-semibold text-primary">
              $ {data?.totalSpent || "0"}
            </span>
          </div>
        </div>
      </div>
    );
  }
  