import React from "react";
const SearchBar = ({ searchQuery, setSearchQuery }) => (
  <div className="m-0 w-full">
    <label className="sr-only" htmlFor="equipment-search">Search equipment</label>
    <div className="flex items-center gap-3">
      <span className="pl-2 text-xl text-[#719083]" aria-hidden="true">⌕</span>
      <input id="equipment-search" type="search" placeholder="Search for equipment..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full rounded-xl border border-[#dce8e1] bg-white px-4 py-3 text-sm text-[#244537] outline-none transition placeholder:text-[#9aaba2] focus:border-[#58a77e] focus:ring-4 focus:ring-[#58a77e]/10" />
    </div>
  </div>
);
export default SearchBar;
