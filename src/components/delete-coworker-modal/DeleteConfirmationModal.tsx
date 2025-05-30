import React from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteConfirmationModal: React.FC<Props> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/60">
      <div className="bg-[#232428] p-6 rounded-lg max-w-sm w-full shadow-lg border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4">Are you sure?</h2>
        <p className="text-gray-300 mb-6">This action cannot be undone. Do you want to delete this co-worker?</p>
        <div className="flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-600 rounded-lg text-white hover:bg-gray-500 cursor-pointer">
            Cancel
          </button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-600 rounded-lg text-white hover:bg-red-500 cursor-pointer">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
