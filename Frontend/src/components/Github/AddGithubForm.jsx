// components/Github/AddGithubForm.jsx
import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

function AddGithubForm({ onSuccess, onClose }) {
  const [github, setGithub] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/v2/users/update/github', { github }, { withCredentials: true });

      Swal.fire({
        icon: 'success',
        title: 'GitHub ID added successfully!',
        confirmButtonColor: '#22c55e',
      });

      onSuccess();
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: error.response?.data?.message || 'Something went wrong!',
        confirmButtonColor: '#dc2626',
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 shadow-md">
        <h2 className="text-xl font-bold mb-4 text-center">Add GitHub Username</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            placeholder="Enter GitHub Username"
            required
          />
          <div className="flex justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddGithubForm;
