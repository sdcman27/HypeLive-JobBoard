import CustomInput from "@/components/custom-input/custom-input";
import UserCardUi from "@/components/user-card-ui/userCard-ui";

export default async function ProfileDetails(){
    return(
        <div className="sm:py-6">
            <div className="grid grid-cols-[1fr_2fr] gap-8">
                <UserCardUi profile imageUrl="/png/jason.png" userName="Jason Price" role="Dance (Hip Hop)" alt="Dance (Hip Hop)" />
                <div className="grid grid-cols-2 gap-x-6 gap-y-8 h-fit">
                    <CustomInput placeholder="Full name" />
                    <CustomInput placeholder="Username" />
                    <CustomInput placeholder="Location" />
                    <CustomInput placeholder="Birthdate" />
                    <CustomInput placeholder="Email Address" />
                    <CustomInput placeholder="Gender" />
                    <CustomInput placeholder="Contracts" />
                    <CustomInput placeholder="Follower Count" />
                </div>
            </div>
        </div>
    )
}