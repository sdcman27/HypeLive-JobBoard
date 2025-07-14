import Image from "next/image";
import React from "react";

interface userProp {
  imageUrl: string;
  alt: string;
  userName: string;
  role: string;
  profile?: boolean;
}

const UserCardUi: React.FC<userProp> = ({
  imageUrl,
  alt,
  userName,
  role,
  profile = false,
}) => {
  const fallbackImage = "/images/fallback-avatar.jpg"; // ensure this exists in public/

  return (
    <div className="bg-black border border-[#515151] lg:rounded-[18px] rounded-[12px] overflow-hidden shadow-lg  w-[270px] h-fit">
      <div className="relative overflow-hidden">
        <Image
          src={imageUrl || fallbackImage}
          alt={alt}
          width={400}
          height={300}
          priority
          className="w-full h-60 object-cover rounded-bl-xl rounded-br-xl"
        />
        {!profile && (
          <div className="absolute inset-0 flex items-center justify-center bg-opacity-50">
            <Image src={"/svg/play.svg"} alt="play" width={40} height={40} />
          </div>
        )}
      </div>
      <div className="p-4 bg-golden flex items-center justify-between w-full text-black">
        <div>
          <h2 className="text-lg font-semibold">{userName}</h2>
          <p className="text-sm mb-4">{role}</p>
        </div>
        <button className="w-fit rounded-lg border border-[#e5e5e5] cursor-pointer px-2 py-1 flex items-center gap-2 bg-white">
          <span> Message</span>
        </button>
      </div>
    </div>
  );
};
export default UserCardUi;
