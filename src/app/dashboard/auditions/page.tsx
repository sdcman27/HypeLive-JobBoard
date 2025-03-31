import Link from "next/link";

export default async function Auditions() {
    return (
        <div className="flex justify-center flex-wrap sm:mt-12 mt-6 items-center gap-8 bg-black">
            {cards.map((card, index) => (
                <Link href={card.path} key={index} className="bg-gray-900 text-white hover-bg-theme w-64 h-32 rounded-lg flex items-center justify-center shadow-lg">
                    <p className="text-center text-lg font-medium">{card.title}</p>
                </Link>
            ))}
        </div>
    )
}
const cards = [
    { title: "Create an Audition", path:"/dashboard/auditions/create-audition" },
    { title: "List of Pending Auditions", path:"/dashboard/auditions/pending-auditions" },
    { title: "Past Auditions", path:"/dashboard/auditions/past-auditions" },
];