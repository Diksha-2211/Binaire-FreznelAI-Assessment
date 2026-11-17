import React, { useState } from 'react';

export function StoreNav({ breadcrumbs, gameTitle }) {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="bg-[#1b2838] shadow-md">
            {/* Store Bar Gradient Navigation */}
            <div className="max-w-[1140px] mx-auto px-4 py-2">
                <div className="bg-gradient-to-r from-[#175082] via-[#2069a5] to-[#175082] rounded shadow-inner px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-[13px] text-white">
                    <div className="flex flex-wrap items-center gap-6 font-medium">
                        <a href="#store" className="hover:text-[#66c0f4] transition">Your Store</a>
                        <a href="#noteworthy" className="hover:text-[#66c0f4] transition">New & Noteworthy</a>
                        <a href="#categories" className="hover:text-[#66c0f4] transition">Categories</a>
                        <a href="#points" className="hover:text-[#66c0f4] transition">Points Shop</a>
                        <a href="#news" className="hover:text-[#66c0f4] transition">News</a>
                        <a href="#labs" className="hover:text-[#66c0f4] transition">Labs</a>
                    </div>

                    {/* Search Input Box */}
                    <div className="flex items-center bg-[#316282] rounded px-2.5 py-1 focus-within:bg-[#5b87a8] transition">
                        <input
                            type="text"
                            placeholder="search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-transparent text-xs text-white placeholder-gray-300 outline-none w-36 sm:w-48"
                        />
                        <button className="text-white hover:text-[#c6d4df] ml-1">
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 16 16">
                                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Steam Breadcrumbs */}
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#8f98a0] mt-3">
                    {breadcrumbs.map((crumb, idx) => (
                        <React.Fragment key={idx}>
                            <a
                                href={crumb.link}
                                className="hover:text-white transition hover:underline"
                            >
                                {crumb.label}
                            </a>
                            {idx < breadcrumbs.length - 1 && <span>&gt;</span>}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}
