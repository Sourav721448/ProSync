import React from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function RegisterModal({ show, onClose }) {
  const [form, setForm] = React.useState({
    fullname: '',
    username: '',
    email: '',
    password: '',
    avatar: null,
    coverImage: null,
    github: '',
    linkedin: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('fullname', form.fullname);
    formData.append('username', form.username);
    formData.append('email', form.email);
    formData.append('password', form.password);
    if (form.avatar) {
      formData.append('avatar', form.avatar);
    }
    if (form.coverImage) {
      formData.append('coverImage', form.coverImage);
    }
    if (form.github) {
      formData.append('github', form.github);
    }
    if (form.linkedin) {
      formData.append('linkedin', form.linkedin);
    }

    try {
      const res = await axios.post('/api/v2/users/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      Swal.fire({
        icon: 'success',
        title: 'Registration successful!',
        showConfirmButton: false,
        timer: 1500,
      });

      // Reset form and close modal
      setForm({
        fullname: '',
        username: '',
        email: '',
        password: '',
        avatar: null,
        coverImage: null,
        github: '',
        linkedin: '',
      });

      onClose();
    } catch (err) {
      console.error('Register failed:', err.response?.data || err.message);
      Swal.fire({
        icon: 'error',
        title: 'Registration failed!',
        text: err.response?.data?.message || 'Please try again.',
      });
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
          {/* Full Name */}
          <FormField label="Full Name" required>
            <input
              type="text"
              name="fullname"
              value={form.fullname}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </FormField>

          {/* Username */}
          <FormField label="Username" required>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </FormField>

          {/* Email */}
          <FormField label="Email" required>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </FormField>

          {/* Password */}
          <FormField label="Password" required>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </FormField>

          {/* GitHub (optional) */}
          <FormField label="GitHub Username">
            <input
              type="text"
              name="github"
              value={form.github}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="e.g., Sourav721448"
            />
          </FormField>

          {/* LinkedIn (optional) */}
          <FormField label="LinkedIn URL">
            <input
              type="text"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="e.g., https://linkedin.com/in/username"
            />
          </FormField>

          {/* Avatar (optional) */}
          <FormField label="Avatar">
            <input
              type="file"
              name="avatar"
              accept="image/*"
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />
          </FormField>

          {/* Cover Image (optional) */}
          <FormField label="Cover Image">
            <input
              type="file"
              name="coverImage"
              accept="image/*"
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />
          </FormField>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4">
            <button type="button" onClick={onClose} className="text-gray-500">
              Cancel
            </button>
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** Reusable FormField component */
function FormField({ label, required, children }) {
  return (
    <div className="grid grid-cols-3 items-center gap-x-4">
      <label className="text-sm font-medium text-right">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <div className="col-span-2">{children}</div>
    </div>
  );
}
