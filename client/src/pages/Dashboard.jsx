import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import api from "../api/axios";
import Navbar from "../components/Navbar";
import HistoryCard from "../components/HistoryCard";

const Dashboard = () => {
  const [prompt, setPrompt] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);

  /**
   * Fetch user's generation history
   */
  const fetchHistory = async () => {
    try {
      setHistoryLoading(true);

      const { data } = await api.get("/history");

      setHistory(data.history || []);
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load history."
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  /**
   * Generate AI content
   */
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      return toast.error("Please enter a prompt.");
    }

    try {
      setLoading(true);

      const { data } = await api.post("/ai/generate", {
        prompt: prompt.trim(),
      });

      toast.success("Content generated successfully!");

      // Add latest result to the top
      setHistory((prev) => [data.data, ...prev]);

      // Clear textarea
      setPrompt("");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to generate content."
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a history item
   */
  const handleDelete = async (id) => {
    try {
      await api.delete(`/history/${id}`);

      setHistory((prev) =>
        prev.filter((item) => item._id !== id)
      );

      toast.success("History deleted.");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to delete history."
      );
    }
  };

  /**
   * Load history when page opens
   */
  useEffect(() => {
    fetchHistory();
  }, []);
    return (
    <>
      <Navbar />

      <main className="container-app py-8">
        {/* Generate Section */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold mb-2">
            AI Content Generator
          </h1>

          <p className="text-gray-500 mb-6">
            Enter a prompt below and generate content using Google Gemini AI.
          </p>

          <textarea
            rows={8}
            className="textarea"
            placeholder="Type your prompt here..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="btn-primary mt-5 disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate Content"}
          </button>
        </div>

        {/* History Section */}
        <section>
          <h2 className="text-2xl font-bold mb-6">
            Generation History
          </h2>

          {historyLoading ? (
            <div className="card text-center">
              <p>Loading history...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="card text-center">
              <p className="text-gray-500">
                No generated content yet.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {history.map((item) => (
                <HistoryCard
                  key={item._id}
                  item={item}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
};

export default Dashboard;