"use client"
import AuditionsList from "@/components/auditions-list/auditions-list";
import { useAuditionsPastList } from "@/lib/hooks/useAuditions";

export default function PastAuditions() {
  const { data, isLoading, isError } = useAuditionsPastList();
  console.log(data, "past user list");

  if (isLoading) {
    return <div className="text-white">Loading past users...</div>;
  }

  if (isError || !data || !Array.isArray(data)) {
    console.error("Error in fetching pending users list");
    return (
      <div className="text-red-500">
        Failed to load past users..!!
      </div>
    );
  }
  return (
    <section>
      <div className="min-h-full w-full max-w-6xl mx-auto bg-black flex flex-col items-center py-10 px-6">
        <h2 className="text-white text-2xl font-bold mb-6 text-left w-full">Past Auditions</h2>
        <div className="space-y-4 w-full overflow-x-auto w-full" style={{scrollbarWidth:"thin"}}>
          <AuditionsList 
            auditions={data}
            pastAuditions />
        </div>
      </div>
    </section>
  )
}