import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AdminNavBar = () => {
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
        <Link to="/rent_admin_home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#176b50] text-xl font-extrabold text-white">R</span>
          <span className="font-['Manrope'] text-[22px] font-extrabold tracking-tight text-[#18392f]">rentify<span className="text-[#2d9b70]">.</span><span className="ml-2 rounded-md bg-[#eaf5ef] px-2 py-1 align-middle text-[10px] font-bold uppercase tracking-widest text-[#24734f]">Admin</span></span>
        </Link>
        <div className="hidden items-center gap-5 md:flex">
          <Link to="/rent_admin_home" className="text-sm font-semibold text-[#315247] hover:text-[#16835b]">Inventory</Link>
          <button onClick={handleLogout} className="rounded-xl border border-[#dce8e2] px-5 py-2.5 text-sm font-bold text-[#315247] hover:bg-[#f0f8f4]">Sign out</button>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="rounded-xl border border-[#dce8e2] px-3 py-2 text-sm font-bold text-[#315247] md:hidden">{isOpen ? "Close" : "Menu"}</button>
      </nav>
      {isOpen && <div className="border-t border-[#e7eeea] bg-white px-5 py-4 md:hidden"><Link to="/rent_admin_home" className="mr-6 font-semibold">Inventory</Link><button onClick={handleLogout} className="font-semibold text-red-600">Sign out</button></div>}
    </header>
  );
};
export default AdminNavBar;
