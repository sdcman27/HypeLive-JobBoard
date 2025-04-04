const UserCardSkeleton = () =>{
    return(
        <div className="bg-white border border-[#515151] lg:rounded-[18px] rounded-[12px] overflow-hidden shadow-lg max-w-[360px] min-w-[280px] w-full h-fit animate-pulse">
            {/* Image Placeholder */}
            <div className="relative overflow-hidden">
                <div className="w-full h-60 bg-gray-300"></div>
            </div>

            {/* Content Placeholder */}
            <div className="p-4 text-center">
                <div className="h-5 w-32 bg-gray-300 mx-auto rounded"></div>
                <div className="h-4 w-24 bg-gray-200 mx-auto rounded mt-2"></div>

                {/* Button Placeholder */}
                <div className="mt-4 h-10 w-32 bg-gray-300 mx-auto rounded"></div>
            </div>
        </div>
    )
}
export default UserCardSkeleton