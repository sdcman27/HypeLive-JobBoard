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
        </div>
      </div>
    </section>
  )
}