"use client"
import RevenueChart from "@/components/rechart/rechart"
import TopVideoChart from "@/components/video-chart/video-chart"
import { useDashboardCategories } from "@/lib/hooks/useDashboard";
import Image from "next/image"

export default function Dashboard() {
    const { data, isLoading, error } = useDashboardCategories({ page: 1, limit: 10 });
    if (isLoading) {
        return (
            <div>Loading...</div>
        )
    }
    if (error) {
        return (
            <div className="text-red-500">Something went wrong. Error in fetching categories...!!</div>
        )
    }
    console.log(data, "dashboard category..!!")
    return (
        <main className="mt-2">
            <h1 className="text-lg font-semibold tracking-wider">Dashboard</h1>
            <section className="bg-[#232428] p-4 rounded-xl mt-4">
                <h2 className="text-primary font-semibold tracking-wider mb-2">Album Tracks</h2>
                <div className="overflow-hidden">
                    <div className="flex gap-4 overflow-x-scroll pb-4" style={{ scrollbarWidth: "none" }}>
                        {albumsArray?.map((album) => {
                            return (
                                <Image key={album?.id} src={album?.imageUrl} alt="user" width={230} height={120} className="w-[230px] h-[120px] object-contain" />
                            )
                        })}
                    </div>
                </div>
                {/* <h2 className="text-primary font-semibold tracking-wider mb-2">Over View</h2> */}
                {/* <div className="overflow-hidden">
                    <div className="flex gap-4 overflow-x-scroll pb-4" style={{ scrollbarWidth: "none" }}>
                        <Link href={"/dashboard/post/category"} className="bg-[#2C2D31] min-w-[250px] p-4 rounded-lg flex items-center gap-4 pr-4">
                            <div className="rounded-lg bg-primary w-fit p-2 flex-none">
                                <Image src={"/svg/dance.svg"} alt={"category"} width={24} height={24} />
                            </div>
                            <p>
                            <span className="block">Most Liked Category</span>
                            <span className="whitespace-nowrap w-[150px] w-inherit text-sm text-primary">{data?.category}</span>
                            </p>
                        </Link>
                        {overview?.map((value) => {
                            return (
                                <div key={value?.id} className="bg-[#2C2D31] w-[250px] p-4 rounded-lg flex items-center gap-2 pr-4">
                                    <div className="rounded-lg bg-primary w-fit p-2 flex-none">
                                        <Image src={value?.icon} alt={value?.alt} width={24} height={24} />
                                    </div>
                                    <span className="whitespace-nowrap w-[150px] w-inherit">{value?.title}</span>
                                </div>
                            )
                        })}
                    </div>
                </div> */}
                <div className="grid xl:grid-cols-[2fr_1fr] gap-4">
                    <div className="w-full overflow-hidden">
                        <RevenueChart />
                    </div>
                    <div className="w-full">
                        <TopVideoChart />
                    </div>
                </div>
            </section>
        </main>
    )
}
const albumsArray = [
    {
        id: 1,
        imageUrl: "/png/track01.png",
    },
    {
        id: 2,
        imageUrl: "/png/track02.png",
    },
    {
        id: 3,
        imageUrl: "/png/track03.png",
    },
    {
        id: 4,
        imageUrl: "/png/track04.png",
    },
    {
        id: 5,
        imageUrl: "/png/track05.png",
    },
]
// const overview = [
//     // {
//     //     id: 1,
//     //     icon: "/svg/dance.svg",
//     //     alt: "dance",
//     //     title: "Dance Hop"
//     // },
//     {
//         id: 2,
//         icon: "/svg/trending.svg",
//         alt: "Trending",
//         title: "Trending"
//     },
//     {
//         id: 3,
//         icon: "/svg/dance.svg",
//         alt: "dance",
//         title: "Dance Hop"
//     },
//     {
//         id: 4,
//         icon: "/svg/popular.svg",
//         alt: "Popular",
//         title: "Popular"
//     },
//     {
//         id: 5,
//         icon: "/svg/favourite.svg",
//         alt: "favourite",
//         title: "Favorites Video"
//     },
// ]