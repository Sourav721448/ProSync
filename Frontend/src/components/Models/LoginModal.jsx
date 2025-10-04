// LoginModal.jsx
import React, { useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function LoginModal({ show, onClose, onLogin, setShowRegister }) {
  const [form, setForm] = React.useState({
    username: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    if (show) {
      setForm({ username: '', email: '', password: '' });
    }
  }, [show]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/v2/users/login', form);
      Swal.fire('Login Successful', '', 'success');
      onLogin();       // Updates isLoggedIn
      onClose();       // Closes login modal
    } catch (err) {
      Swal.fire({
        title: 'Login Failed',
        text: err.response?.data?.message || err.message,
        icon: 'error',
      });
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-md">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="text-gray-500">
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Login
            </button>
          </div>
        </form>

        {/* 🔗 Register Link */}
        <p className="mt-4 text-center text-sm text-gray-600">
          New user?{' '}
          <button
            className="text-orange-600 hover:underline font-medium"
            onClick={() => {
              onClose();              // close login modal
              setShowRegister(true);  // open register modal
            }}
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
}
