"use client";

import { useState } from "react";

export default function NewProjectModal({ isOpen, onClose, onCreate }) {
  const [projectName, setProjectName] = useState("");
  const [client, setClient] = useState("");
  const [progress, setProgress] = useState(0);

  const handleCreate = () => {
    onCreate({ projectName, client, progress });
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">New Project</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Project Name</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Client</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded"
            value={client}
            onChange={(e) => setClient(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Progress</label>
          <input
            type="range"
            min="0"
            max="100"
            className="w-full"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
          <div className="text-center">{progress}%</div>
        </div>
        <div className="flex justify-end">
          <button
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded mr-2"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={handleCreate}
          >
            Create Project
          </button>
        </div>
      </div>
    </div>
  );
}