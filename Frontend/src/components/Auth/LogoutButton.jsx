import React from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom'; // ✅ import useNavigate

export default function LogoutButton({ onLogout }) {
  const navigate = useNavigate(); // ✅ initialize navigate

  const handleLogout = async () => {
    try {
      await axios.post('/api/v2/users/logout');

      // ✅ Show SweetAlert on success
      Swal.fire({
        icon: 'success',
        title: 'Logged out successfully!',
        confirmButtonColor: '#dc2626',
      });

      onLogout();              // update parent state
      navigate('/');           // ✅ redirect to home
      console.log('Logged out and redirected to home');
    } catch (err) {
      console.error('Logout failed:', err.response?.data || err.message);

      // ❌ Show SweetAlert on failure
      Swal.fire({
        icon: 'error',
        title: 'Logout Failed',
        text: err.response?.data?.message || 'Something went wrong!',
        confirmButtonColor: '#dc2626',
      });
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2 mr-2"
    >
      Logout
    </button>
  );
}
