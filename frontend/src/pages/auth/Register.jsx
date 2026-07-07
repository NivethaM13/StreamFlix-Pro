import { useState } from "react";
import { registerUser } from "../../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    phone: "",
    role: "USER",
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
      await registerUser(formData);
      alert("Registration Successful!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-xl w-[420px]"
      >
        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Register
        </h1>

        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          onChange={handleChange}
        />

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
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full p-3 mb-6 rounded bg-zinc-800 text-white"
          onChange={handleChange}
        >
          <option value="USER">User</option>
          <option value="CONTENT_MANAGER">Content Manager</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button
          className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;