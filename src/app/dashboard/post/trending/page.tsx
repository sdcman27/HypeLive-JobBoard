"use client"
// import PostCard from "@/components/post-card"
import { useDashboardCategories } from "@/lib/hooks/useDashboard";

export default function Post() {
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
        <main>
            <h1 className="sm:text-xl text-lg font-semibold mt-6 tracking-wide">Trending Posts</h1>
            {/* {data?.posts?.map((post)=>{
                return(

                    <PostCard
                    key={post?.postId}
                        userImage={post?.avatar || "/dummy-user.avif"}
                        username={post?.username || "N/A"}
                        postMedia={post?.url}
                        category={post?.category || "N/A"}
                        likes={324}
                        thumbnail={post?.thumbnail}
                    />
                )
            })} */}
        </main>
    )
}