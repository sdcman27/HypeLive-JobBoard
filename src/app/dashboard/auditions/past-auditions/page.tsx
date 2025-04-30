"use client"
import AuditionsList from "@/components/auditions-list/auditions-list";
import { useAuditionsPastList } from "@/lib/hooks/useAuditions";

export default function PastAuditions() {
  const { data, isLoading, isError } = useAuditionsPastList();
  console.log(data, "past user list");

  if (isLoading) {
    return <div className="text-white mt-6">Loading past users...</div>;
  }

  if (isError || !data || !Array.isArray(data)) {
    console.error("Error in fetching pending users list");
    return (
      <div className="text-red-500 mt-6">
        Failed to load past users..!!
      </div>
    );
  }
  console.log(data, "datadata")
  return (
    <section>
      <div className="min-h-full w-full max-w-6xl mx-auto bg-black flex flex-col items-center py-10 px-6">
        <h2 className="text-white text-2xl font-bold mb-6 text-left w-full">Past Auditions</h2>
        <div className="space-y-4 w-full bg-[#232428] rounded-xl p-4"> 
          <AuditionsList
            auditions={data}
            pastAuditions />
{/* 
          <div className="flex flex-wrap gap-6">
            {data?.map((pastUser) => {
              return (
                <>
                  <Link
                    href={`/dashboard/auditions/past-auditions/${pastUser?.id}`}
                    key={pastUser?.id}
                    className="text-black max-w-[280px] w-full rounded-xl overflow-hidden shadow-lg">
                    <Image src={pastUser?.talentAvatar} alt="user" width={280} height={140} className="w-full h-[250px] object-cover bg-black" />
                    <div className="pb-6 px-4 bg-primary pt-4">
                      <div>
                        <h3 className="text-lg font-semibold">{pastUser.fullName || "--"}</h3>
                        
                      </div>
                      
                    </div>
                  </Link>
                </>
              )
            })}
          </div> */}


        </div>
      </div>
    </section>
  )
}