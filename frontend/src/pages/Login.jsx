import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api"; // Axios instance using .env variable

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post("users/login", { email, password });

    console.log("Full response:", res.data);

    // Destructure correctly
    const { _id, name, email: userEmail, token } = res.data;
    console.log("Token:", token);
    console.log("User ID:", _id);
    console.log("User Name:", name);
    console.log("User Email:", userEmail);

    // Store token and user data
    localStorage.setItem("token", token);
    localStorage.setItem("userId", _id);
    localStorage.setItem("user", JSON.stringify({ _id, name, email: userEmail }));

    alert("Login successful!");
    navigate("/dashboard");
  } catch (err) {
    console.error("Login error:", err.response || err);
    alert(err.response?.data?.message || "Login failed");
  }
};




  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md font-semibold hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
