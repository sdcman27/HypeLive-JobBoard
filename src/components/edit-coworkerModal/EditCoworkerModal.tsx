import React, { useEffect, useState, useRef } from "react";
import { useUpdateCoworker } from "@/lib/hooks/useSettings";
import { useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "@/lib/enums/enums";
import { ICoWorkerResponse } from "@/types/ISettings";
import { IUpdateCoworkerPayload } from "@/lib/api/settingsAction";
import { toast } from "react-toastify";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    coworker: ICoWorkerResponse | null;
}
type CoworkerStatus = "pending" | "accepted" | "rejected";

const EditCoworkerModal: React.FC<Props> = ({ isOpen, onClose, coworker }) => {
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState<"pending" | "accepted" | "rejected">("pending");
    const modalRef = useRef<HTMLDivElement>(null);
    const queryClient = useQueryClient();
    const updateMutation = useUpdateCoworker();
    console.log(status, "coworker")

    useEffect(() => {
        if (coworker) {
            setCategory(coworker.category || "");

            // Handle "hired" as "accepted"
            const normalizedStatus =
                coworker.status === "hired" ? "accepted" : coworker.status;

            setStatus(normalizedStatus as "pending" | "accepted" | "rejected");
        }
    }, [isOpen, coworker]);

    const handleClickOutside = (e: MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    const handleSubmit = () => {
        if (!coworker) return;

        const payload: IUpdateCoworkerPayload = {
            category,
            status,
        };

        updateMutation.mutate(
            { id: coworker.id, data: payload },
            {
                onSuccess: () => {
                    toast.success("Co-worker updated.");
                    queryClient.invalidateQueries({ queryKey: [QueryKeys.TALENT_HUB_CO_WORKERS] });
                    onClose();
                },
                onError: () => toast.error("Failed to update."),
            }
        );
    };

    if (!isOpen || !coworker) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-lg bg-opacity-60">
            <div
                ref={modalRef}
                className="bg-[#1f1f1f] rounded-xl shadow-lg p-6 w-full max-w-md relative"
            >
                {/* Close Button */}
                <button
                    className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl cursor-pointer"
                    onClick={onClose}
                >
                    &times;
                </button>

                <h2 className="text-lg font-semibold mb-4 text-white">Edit Co-worker</h2>

                {/* Category Input */}
                <div className="mb-4">
                    <label className="block text-sm mb-1 text-gray-300">Category</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 rounded-md bg-[#2a2a2a] border border-gray-600 text-white focus:outline-none"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />
                </div>

                {/* Status Select */}
                <div className="mb-4">
                    <label className="block text-sm mb-1 text-gray-300">Status</label>
                    <select
                        className="w-full px-4 py-2 rounded-md bg-[#2a2a2a] border border-gray-600 text-white"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as CoworkerStatus)}
                    >
                        <option value="pending">Pending</option>
                        <option value="accepted">Accepted</option> {/* 👈 Just change label */}
                        <option value="rejected">Rejected</option>
                    </select>
                    {updateMutation.isError && (
                        <p className="text-red-500 text-sm mt-2">
                            &quot;Update failed. Please try again.&quot;
                        </p>
                    )}

                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                    <button
                        onClick={handleSubmit}
                        className="bg-primary px-4 py-2 rounded-md text-black font-semibold hover:opacity-90 cursor-pointer"
                    >
                         {updateMutation.isPending ? "Updating..." : "Update"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditCoworkerModal;
