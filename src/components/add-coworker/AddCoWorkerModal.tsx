import { QueryKeys } from "@/lib/enums/enums";
import { useAddCoWorker } from "@/lib/hooks/useSettings";
import { useTalentHubUsersList } from "@/lib/hooks/useTalentSearch";
import { TalentHubSearchFilters } from "@/types/ISearch";
import { useQueryClient } from "@tanstack/react-query";
import React from "react";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddCoWorkerModal({ isOpen, onClose }: Props) {
    const queryClient = useQueryClient();
    const [selectedUser, setSelectedUser] = React.useState("");
    const [selectedCategory, setSelectedCategory] = React.useState("");
     const [filters] = React.useState<TalentHubSearchFilters>({
        viewType: "list", // default
    });

    const { mutate: addCoWorker, isPending, isError: error } = useAddCoWorker();
    const { data, isLoading, isError } = useTalentHubUsersList(filters as TalentHubSearchFilters);
    console.log(data, "data worker");

    if (isPending) {
        return (
            <div>Adding co-worker...</div>
        )
    }
    if (error) {
        return (
            <div>Error in adding co-worker..!!</div>
        )
    }  

    if (isLoading) {
        return (
            <div className="p-4">
                Loading...
            </div>
        );
    }
    if (isError) {
        return (
            <div className="p-4">Error in fetching user list</div>
        )
    }

  const handleSubmit = () => {
    if (!selectedUser || !selectedCategory) {
        alert("Please select both user and category");
        return;
    }
    addCoWorker({
        coWorkerUserId: selectedUser,
        category: selectedCategory,
    }, {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: [QueryKeys.TALENT_HUB_CO_WORKERS] }); // ✅ correct usage
                setSelectedUser('');
                setSelectedCategory('')
                onClose();
            },
            onError: () => {
                alert("Failed to add co-worker");
            },
        });

    console.log("Co-worker Added:", { selectedUser, selectedCategory });
};


    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-[#1e1e1e] text-white p-6 rounded-xl w-[90%] max-w-md shadow-lg border border-secondary relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 text-white text-xl font-bold cursor-pointer"
                >
                    &times;
                </button>

                <h2 className="text-xl font-semibold mb-6 text-center">Add a Co-Worker</h2>

                <div className="space-y-6">
                    <select
                        value={selectedUser}
                        onChange={(e) => setSelectedUser(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-[#2a2a2a] text-white"
                    >
                        <option value="">Select User</option>
                        {data?.data?.map((value) => {
                            return (
                                <option key={value?.userId} value={value?.userId}>{value?.username}</option>
                            )
                        })}
                    </select>

                    <input
                        placeholder="Enter category"
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-[#2a2a2a] text-white"
                    />

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-primary text-black py-2 rounded-lg font-semibold cursor-pointer"
                    >
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}
