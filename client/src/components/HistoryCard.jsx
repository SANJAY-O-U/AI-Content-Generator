import { FaCopy, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

const HistoryCard = ({ item, onDelete }) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.response);
      toast.success("Copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy content.");
    }
  };

  return (
    <div className="card mb-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-gray-800">
          Prompt
        </h3>

        <span className="text-sm text-gray-500">
          {new Date(item.createdAt).toLocaleString()}
        </span>
      </div>

      {/* Prompt */}
      <div className="bg-gray-100 rounded-lg p-3 mb-5 whitespace-pre-wrap break-words">
        {item.prompt}
      </div>

      {/* Response */}
      <h3 className="font-bold text-lg mb-3 text-gray-800">
        AI Response
      </h3>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 whitespace-pre-wrap break-words text-gray-700">
        {item.response}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-5">
        <button
          onClick={handleCopy}
          className="btn-primary flex items-center gap-2"
        >
          <FaCopy />
          Copy
        </button>

        <button
          onClick={() => onDelete(item._id)}
          className="btn-danger flex items-center gap-2"
        >
          <FaTrash />
          Delete
        </button>
      </div>
    </div>
  );
};

export default HistoryCard;