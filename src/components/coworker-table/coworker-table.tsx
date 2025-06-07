import { ICoWorkerResponse } from "@/types/ISettings";
import Image from "next/image";
import React from "react";
import AddCoWorkerModal from "../add-coworker/AddCoWorkerModal";
import { useDeleteCoworker } from "@/lib/hooks/useSettings";
import DeleteConfirmationModal from "../delete-coworker-modal/DeleteConfirmationModal";
import { useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "@/lib/enums/enums";
import EditCoworkerModal from "../edit-coworkerModal/EditCoworkerModal";

interface coWorkerProp {
    coWorkersData: ICoWorkerResponse[] | []
}

export default function CoWorkerTable({ coWorkersData }: coWorkerProp) {

    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
    const [selectedCoworkerId, setSelectedCoworkerId] = React.useState<string | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);
const [selectedCoworker, setSelectedCoworker] = React.useState<ICoWorkerResponse | null>(null);

    const deleteMutation = useDeleteCoworker();
    const queryClient = useQueryClient();

    console.log(coWorkersData, "coWorkersData")

    const handleDeleteClick = (id: string) => {
        setSelectedCoworkerId(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (!selectedCoworkerId) return;

        deleteMutation.mutate(selectedCoworkerId, {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: [QueryKeys.TALENT_HUB_CO_WORKERS] });
                setIsDeleteModalOpen(false);
                setSelectedCoworkerId(null);

            },
        });
    };

    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 4;

    const totalPages = Math.ceil(coWorkersData.length / itemsPerPage);

    const paginatedData = coWorkersData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const goToNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const goToPrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };



    return (
        <div className="text-gray-100 p-6">
            {/* Top Bar */}
            <div className="md:flex justify-between items-center mb-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="border border-secondary rounded-lg px-4 py-2 focus:outline-none"
                    />

                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-primary px-4 py-2 rounded-lg font-semibold flex items-center gap-2 cursor-pointer text-black whitespace-nowrap md:mt-0 mt-2">
                    <span>
                        <Image src={"/svg/add.svg"} alt="add" width={24} height={24} />
                    </span> Add Co-Worker
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                <table className="min-w-full border border-yellow-500 rounded-lg overflow-hidden">
                    <thead>
                        <tr>
                            <th className="p-3 text-left"><input type="checkbox" /></th>
                            <th className="p-3 text-left">Name</th>
                            {/* <th className="p-3 text-left">Email</th> */}
                            <th className="p-3 text-left">Category</th>
                            <th className="p-3 text-left whitespace-nowrap">Access Level</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData?.length > 0 ?

                            <>
                                {paginatedData?.map((row) => (
                                    <tr key={row?.id} className="border border-secondary mr-6">
                                        <td className="p-3 border-l"><input type="checkbox" /></td>
                                        <td className="p-3 flex items-center gap-2 mr-6">
                                            <img src={row?.avatar || "/dummy-user.avif"} alt="avatar" className="w-8 h-8 rounded-full" />
                                            <span className="whitespace-nowrap">{row?.name}</span>
                                        </td>
                                        {/* <td className="p-3">{row.email}</td> */}
                                        <td className="p-3 whitespace-nowrap">{row?.category}</td>
                                        <td className="p-3 whitespace-nowrap">Admin</td>
                                        <td className="p-3">
                                            <span
                                                className={`px-3 py-1 rounded-full w-22 text-center border block text-sm ${row?.status === "pending"
                                                    ? "bg-[#625a3c] text-[#e1c258] border-[#e1c258]"
                                                    : row?.status==="hired"? "bg-[#2e4239] text-[#1bff7a] border-[#1bff7a]":
                                                    "bg-[#422d31] text-[#ff3535] border-[#ff3535]"
                                                    }`}
                                            >
                                                {row?.status}
                                            </span>
                                        </td>
                                        <td className="p-3 flex items-center gap-2 block w-28">
                                            <button className="cursor-pointer flex-none">
                                                <Image src={"/svg/eye.svg"} alt="eye" width={24} height={24} />
                                            </button>
                                            <button className="cursor-pointer flex-none" onClick={() => {
                                                setSelectedCoworker(row);
                                                setIsEditModalOpen(true);
                                            }}>
                                                <Image src={"/svg/edit.svg"} alt="dit" width={24} height={24} />

                                            </button>
                                            <button className="cursor-pointer flex-none" onClick={() => handleDeleteClick(row?.id)}>
                                                <Image src={"/svg/delete.svg"} alt="delete" width={24} height={24} />

                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </> : (
                                <tr>
                                    <td colSpan={5} className="text-center p-4">
                                        No data
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
                <DeleteConfirmationModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={confirmDelete}
                />
            </div>
            <div className="flex justify-between items-center mt-4">
                <p className="text-sm">
                    Page <span className="font-semibold">{currentPage}</span> of{" "}
                    <span className="font-semibold">{totalPages}</span>
                </p>
                <div className="flex gap-2">
                    <button
                        onClick={goToPrevPage}
                        disabled={currentPage === 1}
                        className={`px-4 py-1.5 border border-[#434141] rounded-lg bg-[#232428] ${currentPage === 1
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-secondary-dark cursor-pointer"
                            }`}
                    >
                        Previous
                    </button>
                    <button
                        onClick={goToNextPage}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-1.5 border border-[#434141] rounded-lg bg-[#232428] ${currentPage === totalPages
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-secondary-dark cursor-pointer"
                            }`}
                    >
                        Next
                    </button>
                </div>
            </div>
            <AddCoWorkerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <EditCoworkerModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                coworker={selectedCoworker}
            />
        </div>
    );
}