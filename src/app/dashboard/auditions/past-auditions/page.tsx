import AuditionsList from "@/components/auditions-list/auditions-list";

export default function PastAuditions(){
    return(
        <section>
      <div className="min-h-full w-full max-w-6xl mx-auto bg-black flex flex-col items-center py-10 px-6">
        <h2 className="text-white text-2xl font-bold mb-6 text-left w-full">Past Auditions</h2>
        <div className="space-y-4 w-full">
       <AuditionsList
        auditions={auditions}
         pastAuditions />
       </div>
      </div>
    </section>
    )
}
const auditions = [
    {
      id: "3bd546c6-402b-4914-b608-3c1439bf30c0",
        roomName: "ffd66c3d-4861-4268-8124-3b8694b3b818",
        recruiterId: "60128d94-48c7-4e1c-91b4-c917a5e4dbba",
        talentUserId: "d2392262-0c1a-4507-84e7-e17e25a252b5",
        jobId: "2fac7524-57bc-46b2-9307-c73e289cfad3",
        scheduledAt: "2025-04-10T15:22:54.000Z",
      status: "pending",
        hired: false,
        notes: "Well done!",
        createdAt: "2025-04-08T19:28:47.595Z",
        updatedAt: "2025-04-08T19:28:47.595Z",
        talentUsername: "seth",
        talentAvatar: "https://imagedelivery.net/7B3cXM_k3gJSqf-MX4pz4g/aab06a54-0d84-4ed7-7882-aa7f9358ec00/public",
        campaignName: "Test Job!",
        talentCategory: "Other"
    },
   
  
  ];