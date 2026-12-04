import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import NavBar from "../components/Navbar";

const ToolHome = () => {
  const [tools, setTools] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("title-asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/tools")
      .then((res) => setTools(res.data))
      .catch(() => setError("We couldn't load the equipment right now. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const sortedTools = useMemo(() => {
    const filtered = tools.filter((tool) =>
      (tool.tool_title || "").toLowerCase().includes(searchQuery.toLowerCase())
    );
    return [...filtered].sort((a, b) => {
      switch (sortOption) {
        case "title-desc": return (b.tool_title || "").localeCompare(a.tool_title || "");
        case "price-asc": return Number(a.tool_price) - Number(b.tool_price);
        case "price-desc": return Number(b.tool_price) - Number(a.tool_price);
        default: return (a.tool_title || "").localeCompare(b.tool_title || "");
      }
    });
  }, [tools, searchQuery, sortOption]);

  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      <NavBar />
      <main className="mx-auto max-w-[1440px] px-5 pb-16 pt-9 md:px-10 md:pt-14">
        <section className="relative overflow-hidden rounded-[30px] bg-[#123d30] px-7 py-10 text-white md:px-12 md:py-14">
          <div className="absolute -right-12 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-40 right-44 h-72 w-72 rounded-full bg-[#2c8c65]/20 blur-2xl" />
          <div className="relative max-w-2xl">
            <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-[#bdebd5]">Rent smarter. Build more.</span>
            <h1 className="font-['Manrope'] text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">The right tools for<br className="hidden sm:block" /> your next big idea.</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#d2e5dc] md:text-lg">Find the equipment you need, when you need it. Explore available tools and book with confidence.</p>
          </div>
          <div className="relative mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-2 shadow-2xl shadow-black/10 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1 [&>div]:m-0 [&_input]:w-full [&_input]:border-0 [&_input]:bg-transparent [&_input]:px-4 [&_input]:py-3 [&_input]:text-sm [&_input]:text-[#18392f] [&_input]:outline-none [&_input]:ring-0" >
              <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-[#f1f6f3] px-3 py-3 sm:min-w-[190px]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6d8278]">Sort</span>
              <select id="sortOptions" value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-[#234a3c] outline-none">
                <option value="title-asc">Name: A–Z</option>
                <option value="title-desc">Name: Z–A</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
              </select>
            </div>
          </div>
        </section>

        <section className="mt-11">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#27936a]">Discover your next rental</p>
              <h2 className="mt-2 font-['Manrope'] text-2xl font-extrabold tracking-tight text-[#18392f] md:text-3xl">Explore equipment</h2>
              <p className="mt-1 text-sm text-[#75877e]">{sortedTools.length} {sortedTools.length === 1 ? "item" : "items"} available to explore</p>
            </div>
          </div>

          {loading ? <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{[1,2,3,4].map((n) => <div key={n} className="h-80 animate-pulse rounded-3xl bg-[#e8efeb]" />)}</div>
          : error ? <div className="rounded-2xl border border-red-100 bg-white p-8 text-center text-sm font-medium text-red-600">{error}</div>
          : sortedTools.length ? <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedTools.map((tool) => (
              <Link to={`/tools_home/${tool._id}`} key={tool._id} className="group overflow-hidden rounded-[24px] border border-[#e7eeea] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c8dfd2] hover:shadow-xl hover:shadow-[#1b4c3820]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e8efeb]">
                  {tool.tool_photos?.length ? <img src={`http://localhost:5000/uploads/${tool.tool_photos[0]}`} alt={tool.tool_title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="grid h-full place-items-center text-sm font-semibold text-[#8aa096]">No image available</div>}
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#286b4e] shadow-sm">Available to rent</span>
                </div>
                <div className="p-5">
                  <h3 className="truncate font-['Manrope'] text-lg font-extrabold text-[#1c3c30]">{tool.tool_title}</h3>
                  <p className="mt-2 min-h-10 text-sm leading-5 text-[#7b8b83]">{tool.tool_description || "Explore this item and check its rental details."}</p>
                  <div className="mt-4 flex min-h-6 flex-wrap gap-1.5">{(tool.tool_perks || []).slice(0, 2).map((perk, i) => <span key={i} className="rounded-lg bg-[#f0f6f2] px-2.5 py-1 text-[11px] font-bold text-[#47715c]">{perk}</span>)}</div>
                  <div className="mt-5 flex items-end justify-between border-t border-[#edf1ee] pt-4">
                    <div><span className="block text-[10px] font-bold uppercase tracking-widest text-[#94a39b]">Rental rate</span><span className="mt-1 block font-['Manrope'] text-xl font-extrabold text-[#176b50]">Rs. {tool.tool_price}<span className="font-sans text-xs font-semibold text-[#87978e]"> / day</span></span></div>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#eaf5ef] text-lg font-bold text-[#176b50] transition group-hover:bg-[#176b50] group-hover:text-white">↗</span>
                  </div>
                </div>
              </Link>
            ))}
          </div> : <div className="rounded-3xl border border-dashed border-[#cbdad1] bg-white px-6 py-16 text-center"><div className="text-3xl">⌕</div><h3 className="mt-3 font-['Manrope'] text-lg font-extrabold text-[#254638]">No equipment found</h3><p className="mt-1 text-sm text-[#84948b]">Try a different search term.</p></div>}
        </section>
      </main>
      <footer className="border-t border-[#e6ede8] bg-white px-5 py-7 text-center text-xs font-medium text-[#8b9a92]">© {new Date().getFullYear()} Rentify · Making rentals simpler.</footer>
    </div>
  );
};
export default ToolHome;
