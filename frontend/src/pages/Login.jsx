import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = () => {
    console.log("Login data:", form);
    alert("Login clicked");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-96 p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>

        <Input label="Email" name="email" value={form.email} onChange={handleChange} />
        <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} />

        <Button text="Login" onClick={handleLogin} />

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link className="text-blue-600" to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}