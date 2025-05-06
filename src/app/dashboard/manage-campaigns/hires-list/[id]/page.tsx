// "use client"
import HireUserProfile from "./clientPage";
interface Props {
    params: {
        id: string;
    };
}
export default async function ProfileDetails({ params }: Props) {
    const id = (await params).id
  
    return (
       <>
        <HireUserProfile userId={id} />
       </>
    )
}