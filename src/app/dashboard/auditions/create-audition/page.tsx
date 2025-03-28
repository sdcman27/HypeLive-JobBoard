export default async function CreateAuditions(){
    return(
        <div className="flex justify-center items-center min-h-full bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`bg-gray-900 text-white rounded-lg flex items-center justify-center shadow-lg 
            ${card.fullWidth ? "col-span-2 w-96 h-24 mx-auto" : "w-64 h-24"}`}
          >
            <p className="text-center text-lg font-medium">{card.title}</p>
          </div>
        ))}
      </div>
    </div>
    )
}
const cards = [
    { title: "Create an Audition", fullWidth: true },
    { title: "List of Pending Auditions", fullWidth: false },
    { title: "Past Auditions", fullWidth: false },
  ];