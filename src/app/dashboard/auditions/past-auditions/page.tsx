import AuditionsList from "@/components/auditions-list/auditions-list";

export default async function PastAuditions(){
    return(
        <section>
      <div className="min-h-full w-full max-w-6xl mx-auto bg-black flex flex-col items-center py-10 px-6">
        <h2 className="text-white text-2xl font-bold mb-6 text-left w-full">Past Auditions</h2>
        <div className="space-y-4 w-full">
       <AuditionsList auditions={auditions} pastAuditions />
       </div>
      </div>
    </section>
    )
}
const auditions = [
    {
      id: "1",
      name: "Evan Yates",
      email: "evanyates@gmail.com",
      date: "01/01/2025",
      campaign: "T-Mobile",
      time: "2:50 PM",
      category: "Dance",
      image: "/png/jonathan.png",
    },
    {
      id: "2",
      name: "Evan Yates",
      email: "evanyates@gmail.com",
      date: "01/01/2025",
      campaign: "T-Mobile",
      time: "2:50 PM",
      category: "Dance",
      image: "/png/jonathan.png",
    },
    {
      id: "3",
      name: "Evan Yates",
      email: "evanyates@gmail.com",
      date: "01/01/2025",
      campaign: "T-Mobile",
      time: "2:50 PM",
      category: "Dance",
      image: "/png/jonathan.png",
    },
    {
      id: "4",
      name: "Evan Yates",
      email: "evanyates@gmail.com",
      date: "01/01/2025",
      campaign: "T-Mobile",
      time: "2:50 PM",
      category: "Dance",
      image: "/png/jonathan.png",
    },
    {
      id: "5",
      name: "Evan Yates",
      email: "evanyates@gmail.com",
      date: "01/01/2025",
      campaign: "T-Mobile",
      time: "2:50 PM",
      category: "Dance",
      image: "/png/jonathan.png",
    },
  
  ];