import PostCard from "@/components/post-card"

export default function Post() {
    return (
        <main>
            <h1 className="sm:text-xl text-lg font-semibold mt-6 tracking-wide">Most Liked Category</h1>
        <PostCard
            userImage="/dummy-user.avif"
            username="Priya Sharma"
            postMedia="/png/create.png"
            category="Fashion"
            likes={324}
        />
        </main>
    )
}