// "use client"
import HireUserProfile from "./clientPage";
type Param = Promise<{id:string}>
export default async function ProfileDetails({ params }: {params : Param}) {
    const userId = (await params).id
  
    return (
       <>
        <HireUserProfile userId={userId} />
       </>
    )
}