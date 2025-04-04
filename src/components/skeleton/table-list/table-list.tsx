const TableListSkeleton = () =>{
    return(
        <div className="grid grid-cols-[1fr_5fr] gap-4 items-center w-fit justify-between bg-white shadow-md rounded-xl px-4 py-4 space-x-4 animate-pulse">
      {/* Avatar Placeholder */}
      <div className="flex items-center space-x-4 min-w-[200px]">
        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
        <div>
          <div className="h-4 w-24 bg-gray-300 rounded"></div>
          <div className="h-3 w-16 bg-gray-200 rounded mt-1"></div>
        </div>
      </div>

      {/* Info Placeholder */}
      <div className="flex-1 grid grid-cols-[0.8fr_1.5fr_1fr_1fr_1fr_0.2fr] gap-4 text-gray-600 text-sm">
        <div className="h-4 w-20 bg-gray-300 rounded"></div>
        <div className="h-4 w-24 bg-gray-300 rounded"></div>
        <div className="h-4 w-16 bg-gray-300 rounded"></div>
        <div className="h-4 w-20 bg-gray-300 rounded"></div>

        {/* Campaign Name (Optional) */}
        <div className="h-4 w-32 bg-gray-300 rounded"></div>

        {/* Action Button Placeholder */}
        <div className="h-6 w-6 bg-gray-300 rounded"></div>
      </div>
    </div>
    )
}
export default TableListSkeleton