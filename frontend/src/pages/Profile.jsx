import { useEffect, useState } from "react";
import API from "../api/api"; // Axios instance
import { useNavigate } from "react-router-dom";
export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Fetch profile info from backend
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await API.get("/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch {
        alert("Failed to fetch profile");
        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove token
    navigate("/login"); // redirect to login
  };

  if (!user) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Profile</h1>

      <table className="min-w-full bg-white border rounded shadow-md">
        <tbody>
          <tr className="border-b">
            <td className="px-6 py-4 font-semibold">Name</td>
            <td className="px-6 py-4">{user.name}</td>
          </tr>
          <tr className="border-b">
            <td className="px-6 py-4 font-semibold">Email</td>
            <td className="px-6 py-4">{user.email}</td>
          </tr>
          <tr className="border-b">
            <td className="px-6 py-4 font-semibold">Created At</td>
            <td className="px-6 py-4">
              {new Date(user.createdAt).toLocaleString()}
            </td>
          </tr>
          <tr className="border-b">
            <td className="px-6 py-4 font-semibold">Updated At</td>
            <td className="px-6 py-4">
              {new Date(user.updatedAt).toLocaleString()}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="flex justify-center mt-6">
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
