"use client";

// import AuditionsList from "@/components/auditions-list/auditions-list";
// import EventCalendar from "@/components/event-calender/event-calender";
import PendingAuditionsList from "@/components/pending-audition-list/pending-audition-list";
import { useAuditionsPendingList } from "@/lib/hooks/useAuditions";

export default function PendingAuditions() {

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
        <div className="min-h-full w-full max-w-6xl mx-auto bg-black flex flex-col items-center mt-6">
          <h2 className="text-white text-xl font-bold mb-4 text-left w-full">
          List Of Pending Auditions
          </h2>
          {/* <EventCalendar /> */}
          <div className="w-full bg-[#232428] rounded-xl p-6">
            {/* <AuditionsList auditions={data} pendingAuditions /> */}
            <PendingAuditionsList auditions={data} />
          </div>
        </div>
      </section>
    );
  } 