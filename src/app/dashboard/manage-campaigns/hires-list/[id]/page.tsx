// "use client"
import HireUserProfile from "./clientPage";
interface Props {
    params: {
        id: string;
    };
}
export default async function ProfileDetails({ params }: Props) {
  
    return (
       <>
        <HireUserProfile userId={params.id} />
       </>
    )
}