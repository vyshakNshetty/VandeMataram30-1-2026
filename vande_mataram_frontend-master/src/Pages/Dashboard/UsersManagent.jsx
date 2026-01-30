import React, { useState, useEffect } from 'react';
import axios from '../../service/api';

const API_URL = '/users/';
const ME_URL = '/me/';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'admin',
  });

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserRole();
  }, []);

  const fetchUserRole = async () => {
    try {
      const res = await axios.get(ME_URL);
      setRole(res.data.role);
      if (res.data.role === 'admin') {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error fetching user info:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (error) {
      console.log('Error fetching users:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      setFormData({ email: '', password: '', role: 'admin' });
      fetchUsers();
    } catch (error) {
      // Handle validation errors from the backend
      if (error.response && error.response.data) {
        const errorData = error.response.data;
        const messages = Object.values(errorData)
          .flat()
          .join('\n');
        alert(messages);
      } else {
        alert('An error occurred while creating the user.');
      }
    }
  };

  const handleDelete = async (id, email) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete user "${email}"?`
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}${id}/`);
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user.');
    }
  };

  if (loading) {
    return <div className="text-center mt-10 text-gray-500">Loading...</div>;
  }

  if (role !== 'admin') {
    return (
      <div className="text-center mt-10 text-xl text-red-600">
        You do not have permission to perform this action.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">User Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column - Existing Users */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Existing Users</h2>
          {users.length === 0 ? (
            <p className="text-gray-500">No users found.</p>
          ) : (
            <ul className="space-y-3">
              {users.map((user) => (
                <li
                  key={user.id}
                  className="flex items-center justify-between bg-gray-100 p-3 rounded"
                >
                  <div>
                    <p className="font-medium">{user.email}</p>
                    <p className="text-sm text-gray-600 capitalize">
                      {user.role}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(user.id, user.email)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Column - Create User Form */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Add New User</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                className="mt-1 w-full border border-gray-300 p-2 rounded"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="mt-1 w-full border border-gray-300 p-2 rounded"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Role
              </label>
              <select
                name="role"
                className="mt-1 w-full border border-gray-300 p-2 rounded"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="admin">Admin</option>
                <option value="staff">Staff</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add User
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserManagementPage;
