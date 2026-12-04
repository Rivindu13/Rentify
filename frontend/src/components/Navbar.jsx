import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7eeea] bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
        <Link to="/tools_home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#176b50] text-xl font-extrabold text-white shadow-lg shadow-emerald-900/15">R</span>
          <span className="font-['Manrope'] text-[22px] font-extrabold tracking-tight text-[#18392f]">rentify<span className="text-[#2d9b70]">.</span></span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/tools_home" className="text-sm font-semibold text-[#315247] transition hover:text-[#16835b]">Explore equipment</Link>
          <Link to="/booking" className="text-sm font-semibold text-[#315247] transition hover:text-[#16835b]">My bookings</Link>
          <button onClick={handleLogout} className="rounded-xl border border-[#dce8e2] px-5 py-2.5 text-sm font-bold text-[#315247] transition hover:border-[#176b50] hover:bg-[#f0f8f4]">Sign out</button>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="rounded-xl border border-[#dce8e2] px-3 py-2 text-sm font-bold text-[#315247] md:hidden" aria-label="Toggle menu">{isOpen ? "Close" : "Menu"}</button>
      </nav>
      {isOpen && <div className="border-t border-[#e7eeea] bg-white px-5 py-4 md:hidden">
        <div className="flex flex-col gap-4">
          <Link onClick={() => setIsOpen(false)} to="/tools_home" className="font-semibold text-[#315247]">Explore equipment</Link>
          <Link onClick={() => setIsOpen(false)} to="/booking" className="font-semibold text-[#315247]">My bookings</Link>
          <button onClick={handleLogout} className="text-left font-semibold text-[#b34d4d]">Sign out</button>
        </div>
      </div>}
    </header>
  );
};
export default Navbar;
