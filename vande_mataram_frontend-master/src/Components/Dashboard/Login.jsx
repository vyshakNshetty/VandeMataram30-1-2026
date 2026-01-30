import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../service/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("admin/login/token/", { email, password });
      localStorage.setItem("token", response.data.access);
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Username or password is incorrect.");
      } else {
        alert("An error occurred. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 sm:px-6 relative">
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-16 w-16 sm:h-20 sm:w-20"></div>
        </div>
      )}

      <div className="w-full max-w-sm sm:max-w-md p-6 sm:p-8 bg-white rounded shadow-lg z-10">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-blue-700 mb-6 leading-tight">
          Welcome to <br />
          Vande Mataram Gurukulam Admin
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-sm sm:text-base"
            required
            autoComplete="username"
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-sm sm:text-base"
            required
            autoComplete="current-password"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded text-white font-medium text-sm sm:text-base transition ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>

      {/* Spinner CSS */}
      <style>{`
        .loader {
          border-top-color: #2563eb;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
