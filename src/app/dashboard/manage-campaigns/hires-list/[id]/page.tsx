import CustomInput from "@/components/custom-input/custom-input";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import UserIcon from "@/app/assets/svg/user.svg"
import UserNameIcon from "@/app/assets/svg/username.svg"
import LocationIcon from "@/app/assets/svg/location.svg"
import FollowersIcon from "@/app/assets/svg/followers.svg"
// import { InstagramIcon, LinkedInIcon, SpotifyIcon, TwitterIcon } from "@/app/assets/icons/icons";
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import Image from "next/image";


export default function ProfileDetails() {
    return (
        <div className="sm:py-6 max-w-[1550px]">
            <div className="grid lg:grid-cols-[1fr_2.4fr] gap-12">
                <div className="w-fit">
                    <UserCardUi profile imageUrl="/png/jason.png" userName="Jason Price" role="Dance (Hip Hop)" alt="Dance (Hip Hop)" />
                    <div className="flex gap-6 justify-center mt-4">
                        {/* <TwitterIcon />
                        <InstagramIcon />
                        <LinkedInIcon />
                        <SpotifyIcon /> */}
                    </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8 h-fit">
                    <CustomInput placeholder="Full name" icon={UserIcon} alt="user" />
                    <CustomInput placeholder="Username" icon={UserNameIcon} alt="username" />
                    <CustomInput placeholder="Location" icon={LocationIcon} alt="location" />
                    <CustomInput placeholder="Birthdate" />
                    <CustomInput placeholder="Email Address" />
                    <CustomInput placeholder="Gender" />
                    <CustomInput placeholder="Contracts" />
                    <CustomInput placeholder="Follower Count" alt="followers" icon={FollowersIcon} />
                </div>
            </div>
            <div className="my-8">
                <CustomTextArea rows={4} readOnly value={"Creator Bio"} />
            </div>
            <div className="my-8">
                <Image src="/jpg/player.jpg" alt="player" width={1050} height={1050} priority className="w-full" />
            </div>
        </div>
    )
}