// components/LinkedIn/AddLinkedInForm.jsx
import { useState } from "react";

function AddLinkedInForm({ onSuccess }) {
  const [linkedin, setLinkedin] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/api/v2/users/update/linkedin", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ linkedin }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data?.message || "Failed to update LinkedIn");
      }

      const data = await response.json();
      onSuccess(data?.linkedin);  // Pass updated URL back to parent
    } catch (err) {
      setError(err.message || "An error occurred.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <label className="block mb-2">LinkedIn Profile URL:</label>
      <input
        type="url"
        value={linkedin}
        onChange={(e) => setLinkedin(e.target.value)}
        placeholder="https://www.linkedin.com/in/your-profile"
        className="w-full p-2 border border-gray-300 rounded mb-2"
        required
      />
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <button
        type="submit"
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Save
      </button>
    </form>
  );
}

export default AddLinkedInForm;
