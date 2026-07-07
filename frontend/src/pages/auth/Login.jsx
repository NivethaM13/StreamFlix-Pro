import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(formData);

      login(response.user, response.access_token);

      alert("Login Successful!");

      if (response.user.role === "ADMIN") {
        navigate("/admin");
      } else if (response.user.role === "CONTENT_MANAGER") {
        navigate("/manager");
      } else {
        navigate("/user");
      }

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || "Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-xl w-[420px]"
      >
        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-6 mb-6 rounded bg-zinc-800 text-white"
          onChange={handleChange}
        />

        <button
          className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;