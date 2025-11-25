const axios = require("axios");

const API_URL = "http://localhost:3000/user";

// ✅ Update user
async function updateUser(id, newData) {
  try {
    const res = await axios.put(`${API_URL}/${id}`, newData);
    console.log("✏️ User updated:", res.data);
  } catch (err) {
    console.error("❌ Error updating user:", err.response?.data || err.message);
  }
}

// ✅ Delete user
async function deleteUser(id) {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    console.log("🗑️ User deleted:", res.data);
  } catch (err) {
    console.error("❌ Error deleting user:", err.response?.data || err.message);
  }
}