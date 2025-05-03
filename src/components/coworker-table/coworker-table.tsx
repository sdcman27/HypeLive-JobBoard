import Image from "next/image";

export default function CoWorkerTable() {


    return (
        <div className="text-gray-100 p-6">
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="border border-secondary rounded-lg px-4 py-2 focus:outline-none"
                    />

                </div>
                <button className="bg-primary px-4 py-2 rounded-lg font-semibold flex items-center gap-2 cursor-pointer text-black whitespace-nowrap">
                    <span>
                        <Image src={"/svg/add.svg"} alt="add" width={24} height={24} />
                    </span> Add Co-Worker
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full border border-yellow-500 rounded-lg overflow-hidden">
                    <thead>
                        <tr>
                            <th className="p-3 text-left"><input type="checkbox" /></th>
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Category</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.id} className="border border-secondary mr-6">
                                <td className="p-3 border-l"><input type="checkbox" /></td>
                                <td className="p-3 flex items-center gap-2 mr-6">
                                    <img src="https://i.pravatar.cc/40?img=3" alt="avatar" className="w-8 h-8 rounded-full" />
                                    <span className="whitespace-nowrap">{row.name}</span>
                                </td>
                                <td className="p-3">{row.email}</td>
                                <td className="p-3 whitespace-nowrap">{row.category}</td>
                                <td className="p-3">
                                    <span
                                        className={`px-3 py-1 rounded-full w-22 text-center block text-sm ${row.status === "Pending"
                                                ? "bg-[#625a3c] text-[#e1c258]"
                                                : "bg-[#6b3032] text-[#ff3636]"
                                            }`}
                                    >
                                        {row.status}
                                    </span>
                                </td>
                                <td className="p-3 flex items-center gap-2 block w-28">
                                    <button className="cursor-pointer flex-none">
                                        <Image src={"/svg/eye.svg"} alt="eye" width={24} height={24} />
                                    </button>
                                    <button className="cursor-pointer flex-none">
                                        <Image src={"/svg/edit.svg"} alt="dit" width={24} height={24} />

                                    </button>
                                    <button className="cursor-pointer flex-none">
                                        <Image src={"/svg/delete.svg"} alt="delete" width={24} height={24} />

                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
const rows = [
    { id: 1, name: "Gabriel Banks", email: "gabrielbanks@gmail.com", category: "Dance Hop", status: "Pending" },
    { id: 2, name: "Gabriel Banks", email: "gabrielbanks@gmail.com", category: "Dance Hop", status: "Reject" },
    { id: 3, name: "Gabriel Banks", email: "gabrielbanks@gmail.com", category: "Dance Hop", status: "Pending" },
    { id: 4, name: "Gabriel Banks", email: "gabrielbanks@gmail.com", category: "Dance Hop", status: "Reject" },
    { id: 5, name: "Gabriel Banks", email: "gabrielbanks@gmail.com", category: "Dance Hop", status: "Pending" },
    { id: 6, name: "Gabriel Banks", email: "gabrielbanks@gmail.com", category: "Dance Hop", status: "Reject" },
];