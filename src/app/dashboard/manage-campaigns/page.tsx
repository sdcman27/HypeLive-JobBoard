import Link from "next/link";

export default async function ManageCampaigns(){
    return(
        <div className="flex justify-center flex-wrap sm:mt-12 mt-6 items-center gap-8 bg-black ">
        {cards.map((card, index) => (
            <Link href={card.path} key={index} className="bg-gray-900 text-white w-64 h-32 hover-bg-theme rounded-lg flex items-center justify-center shadow-lg">
                <p className="text-center text-lg font-medium">{card.title}</p>
            </Link>
        ))}
    </div>
    )
}
const cards = [
    { title: "Create Contract", path:"/dashboard/manage-campaigns/create-contract" },
    { title: "List of Hires", path:"/dashboard/manage-campaigns/hires-list" },
    { title: "Post a job", path:"/dashboard/manage-campaigns/post-a-job" },
];