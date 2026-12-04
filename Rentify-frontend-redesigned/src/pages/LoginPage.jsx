import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Spinner from "../components/Spinner";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", formData);
      const { token, userType } = res.data;
      localStorage.setItem("token", token);
      if (userType === "admin") navigate("/rent_admin_home"); else navigate("/tools_home");
    } catch (err) { setError(err.response?.data?.message || "Invalid credentials. Please try again."); }
    finally { setLoading(false); }
  };
  return (
    <main className="grid min-h-screen bg-[#f5f8f6] lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-[#123d30] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 top-20 h-[520px] w-[520px] rounded-full border-[70px] border-white/[.04]" />
        <Link to="/" className="relative flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#2b9a6c] text-2xl font-black">R</span><span className="font-['Manrope'] text-2xl font-extrabold">rentify.</span></Link>
        <div className="relative max-w-xl"><p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#9de0bf]">Make room for possibility</p><h1 className="mt-5 font-['Manrope'] text-5xl font-extrabold leading-[1.12] tracking-tight xl:text-6xl">Tools for the work you want to do.</h1><p className="mt-6 max-w-md text-lg leading-8 text-[#d0e4da]">Discover useful equipment, book what you need, and get on with making things happen.</p></div>
        <p className="relative text-xs text-[#a9c8b9]">A simpler way to rent equipment.</p>
      </section>
      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[430px]">
          <Link to="/tools_home" className="mb-12 flex items-center gap-2 font-['Manrope'] text-xl font-extrabold text-[#18392f] lg:hidden"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#176b50] text-white">R</span>rentify.</Link>
          <div className="mb-9"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#29936a]">Welcome back</p><h2 className="mt-3 font-['Manrope'] text-3xl font-extrabold tracking-tight text-[#18392f]">Sign in to Rentify</h2><p className="mt-2 text-sm text-[#829188]">Enter your details to access your account.</p></div>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <div><label className="mb-2 block text-sm font-bold text-[#345447]" htmlFor="email">Email address</label><input id="email" required type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} className="w-full rounded-xl border border-[#dce7e0] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a2b0a9] focus:border-[#58a77e] focus:ring-4 focus:ring-[#58a77e]/10" /></div>
            <div><label className="mb-2 block text-sm font-bold text-[#345447]" htmlFor="password">Password</label><input id="password" required type="password" name="password" autoComplete="current-password" placeholder="Enter your password" value={formData.password} onChange={handleChange} className="w-full rounded-xl border border-[#dce7e0] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a2b0a9] focus:border-[#58a77e] focus:ring-4 focus:ring-[#58a77e]/10" /></div>
            <button disabled={loading} type="submit" className="flex w-full items-center justify-center rounded-xl bg-[#176b50] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#176b50]/15 transition hover:bg-[#10563f] disabled:opacity-60">{loading ? <Spinner /> : "Sign in"}</button>
          </form>
          <p className="mt-7 text-center text-sm text-[#829188]">New to Rentify? <Link to="/" className="font-extrabold text-[#19734f] hover:underline">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
};
export default LoginPage;
