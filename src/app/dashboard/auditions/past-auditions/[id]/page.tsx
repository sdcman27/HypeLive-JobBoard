import { InstagramIcon, LinkedInIcon, SpotifyIcon, TwitterIcon } from "@/app/assets/icons/icons";
import CustomInput from "@/components/custom-input/custom-input";
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import Image from "next/image";

export default async function ViewAuditions(){
    return(
        <div className="sm:py-6 max-w-[1550px]">
        <div className="grid lg:grid-cols-[1fr_2.4fr] gap-12">
            <div className="w-fit">
                <UserCardUi profile imageUrl="/png/jason.png" userName="Jason Price" role="Dance (Hip Hop)" alt="Dance (Hip Hop)" />
                <div className="flex gap-6 justify-center mt-4">
                    <TwitterIcon />
                    <InstagramIcon />
                    <LinkedInIcon />
                    <SpotifyIcon />
                </div>
            </div>
            <div className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8 h-fit">
                    <CustomInput value="Campaign Name" alt="company" readOnly />
                    <CustomInput value="Audition Date" alt="date" readOnly />                    
                    <CustomInput  value={"Hired"} alt="date" readOnly />                    

                </div>
                <CustomTextArea rows={8} value={"Notes......."} readOnly />                
            </div>
        </div>
        <div className="my-8">
            <Image src="/jpg/player.jpg" alt="player" width={1050} height={1050} priority className="w-full" />
        </div>
    </div>
    )
}