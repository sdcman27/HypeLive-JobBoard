"use client";

import AuditionsList from "@/components/auditions-list/auditions-list";
import { useAuditionsPendingList } from "@/lib/hooks/useAuditions";

export default function PendingAuditions() {
  try {
    const { data, isLoading, isError } = useAuditionsPendingList();
    console.log(data, "pending list");

    if (isLoading) {
      return <div className="text-white">Loading pending users...</div>;
    }

    if (isError || !data || !Array.isArray(data)) {
      console.error("Error in fetching pending users list");
      return (
        <div className="text-red-500">
          Failed to load pending users..!!
        </div>
      );
    }

    return (
      <section>
        <div className="min-h-full w-full max-w-6xl mx-auto bg-black flex flex-col items-center py-10 px-6">
          <h2 className="text-white text-2xl font-bold mb-6 text-left w-full">
            Pending Auditions
          </h2>
          <div className="space-y-4 w-full overflow-x-auto w-full" style={{scrollbarWidth:"thin"}}>
            <AuditionsList auditions={data} pendingAuditions />
          </div>
        </div>
      </section>
    );
  } catch (err) {
    console.error("Unexpected error in PendingAuditions:", err);
    return (
      <div className="text-red-500 text-center p-4">
        Oops! Something went wrong. Please refresh or try again later.
      </div>
    );
  }
}
