import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const categories = ["English", "Math", "Science", "Geography", "Computer", "History"];

const AdminPanel = () => {
  const { users, signup, toggleCategory, requests, approveRequest } = useAuth();
  const [newEmail, setNewEmail] = useState("");
  const [newPass, setNewPass] = useState("");

  //  Add new user
  const handleAddUser = () => {
    if (!newEmail || !newPass) {
      alert("Please enter email and password!");
      return;
    }
    const res = signup(newEmail, newPass, "user");
    alert(res.message);
    if (res.success) {
      setNewEmail("");
      setNewPass("");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center"> Admin Panel</h1>

      {/*  Create New User */}
      <div className="bg-white shadow-md p-6 rounded-lg mb-8">
        <h3 className="font-semibold mb-4">👤 Create New User</h3>
        <div className="flex flex-wrap gap-4">
          <input
            type="email"
            placeholder="Email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="border px-3 py-2 rounded w-64"
          />
          <input
            type="password"
            placeholder="Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            className="border px-3 py-2 rounded w-64"
          />
          <button
            onClick={handleAddUser}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Add User
          </button>
        </div>
      </div>

      {/*  Users Table with Unlock Buttons */}
      <div className="overflow-x-auto mb-8">
        <h3 className="font-semibold mb-4">👥 Manage Users</h3>
        <table className="min-w-full border border-gray-300 rounded-xl shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Role</th>
              <th className="px-4 py-2 border">Purchased Categories</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx} className="text-center border-b hover:bg-gray-50">
                <td className="px-4 py-2 border">{user.email}</td>
                <td className="px-4 py-2 border capitalize">{user.role}</td>
                <td className="px-4 py-2 border">
                  {user.purchasedCategories.length > 0
                    ? user.purchasedCategories.join(", ")
                    : "None"}
                </td>
                <td className="px-4 py-2 border">
                  <div className="flex gap-2 justify-center flex-wrap">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => toggleCategory(cat, user.email)}
                        className={`px-3 py-1 rounded-lg text-sm transition 
                          ${
                            user.purchasedCategories.includes(cat)
                              ? "bg-green-500 text-white hover:bg-green-600"
                              : "bg-gray-300 hover:bg-gray-400"
                          }`}
                      >
                        {user.purchasedCategories.includes(cat)
                          ? `✅ ${cat}`
                          : `🔒 ${cat}`}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/*  Pending Requests */}
      <div className="bg-white shadow-md p-6 rounded-lg">
        <h3 className="font-semibold mb-4">📩 Pending Category Requests</h3>
        {requests.filter((r) => r.status === "pending").length === 0 ? (
          <p className="text-gray-500">No pending requests</p>
        ) : (
          <table className="min-w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">User</th>
                <th className="border px-4 py-2 text-left">Category</th>
                <th className="border px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {requests
                .filter((r) => r.status === "pending")
                .map((req, idx) => (
                  <tr key={idx}>
                    <td className="border px-4 py-2">{req.userEmail}</td>
                    <td className="border px-4 py-2">{req.category}</td>
                    <td className="border px-4 py-2">
                      <button
                        onClick={() => approveRequest(req.userEmail, req.category)}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
