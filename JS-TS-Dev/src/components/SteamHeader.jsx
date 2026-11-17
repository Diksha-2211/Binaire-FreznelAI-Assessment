import React, { useState } from 'react';

export function SteamHeader({ cartCount, onOpenCart, currency, onCurrencyChange }) {
    const [activeDropdown, setActiveDropdown] = useState(null);

    return (
        <header className="bg-[#171a21] text-[#c6d4df] text-xs font-sans select-none border-b border-[#1b2838]">
            <div className="max-w-[1140px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                {/* Left Brand & Primary Navigation */}
                <div className="flex items-center gap-8">
                    {/* Steam Logo */}
                    <a href="#store" className="flex items-center gap-2 group">
                        <svg className="w-9 h-9 fill-[#c6d4df] group-hover:fill-white transition" viewBox="0 0 40 40">
                            <path d="M20 2C10.06 2 2 10.06 2 20c0 7.85 5.04 14.53 12.13 16.94l4.63-6.72a6.47 6.47 0 01-.6-2.72c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5-2.91 6.5-6.5 6.5c-.88 0-1.72-.18-2.48-.5l-4.73 6.87A17.93 17.93 0 0020 38c9.94 0 18-8.06 18-18S29.94 2 20 2zm4.66 28.5a4.01 4.01 0 110-8.02 4.01 4.01 0 010 8.02z" />
                        </svg>
                        <span className="text-2xl font-black tracking-widest text-[#dcdedf] group-hover:text-white uppercase">
                            STEAM
                        </span>
                    </a>

                    {/* Main Steam Menu */}
                    <nav className="hidden md:flex items-center gap-6 text-sm font-bold tracking-wider">
                        <div
                            className="relative group"
                            onMouseEnter={() => setActiveDropdown('store')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="text-[#1a9fff] hover:text-[#66c0f4] py-1 border-b-2 border-[#1a9fff] flex items-center gap-1">
                                STORE
                            </button>
                            {activeDropdown === 'store' && (
                                <div className="absolute top-full left-0 mt-1 w-44 bg-[#171a21] shadow-2xl border border-[#3d4450] py-2 z-50 text-xs">
                                    <a href="#store" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Home</a>
                                    <a href="#queue" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Discovery Queue</a>
                                    <a href="#wishlist" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Wishlist</a>
                                    <a href="#points" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Points Shop</a>
                                    <a href="#news" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">News</a>
                                    <a href="#stats" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Stats</a>
                                </div>
                            )}
                        </div>

                        <div
                            className="relative group"
                            onMouseEnter={() => setActiveDropdown('community')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="text-[#b8b6b4] hover:text-white py-1">
                                COMMUNITY
                            </button>
                            {activeDropdown === 'community' && (
                                <div className="absolute top-full left-0 mt-1 w-44 bg-[#171a21] shadow-2xl border border-[#3d4450] py-2 z-50 text-xs">
                                    <a href="#hub" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Home</a>
                                    <a href="#discussions" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Discussions</a>
                                    <a href="#workshop" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Workshop</a>
                                    <a href="#market" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Market</a>
                                    <a href="#broadcasts" className="block px-4 py-2 hover:bg-[#3d4450] hover:text-white">Broadcasts</a>
                                </div>
                            )}
                        </div>

                        <a href="#about" className="text-[#b8b6b4] hover:text-white py-1">ABOUT</a>
                        <a href="#support" className="text-[#b8b6b4] hover:text-white py-1">SUPPORT</a>
                    </nav>
                </div>

                {/* Right Global Actions */}
                <div className="flex items-center gap-3">
                    {/* Currency selector toggle */}
                    <div className="flex items-center bg-[#212c3d] rounded px-2 py-1 text-[11px] gap-1">
                        <span className="text-gray-400">Currency:</span>
                        <button
                            onClick={() => onCurrencyChange(currency === 'INR' ? 'USD' : 'INR')}
                            className="text-[#66c0f4] hover:text-white font-bold cursor-pointer"
                        >
                            {currency === 'INR' ? '₹ INR' : '$ USD'}
                        </button>
                    </div>

                    {/* Install Steam Button */}
                    <button className="bg-[#5c7e10] hover:bg-[#6f9614] transition text-white px-3 py-1.5 rounded-sm flex items-center gap-1.5 text-xs font-semibold shadow-sm">
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 16 16">
                            <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                            <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
                        </svg>
                        Install Steam
                    </button>

                    {/* Cart Button */}
                    <button
                        onClick={onOpenCart}
                        className="relative bg-[#212c3d] hover:bg-[#2e3e57] text-[#c6d4df] hover:text-white px-2.5 py-1.5 rounded-sm flex items-center gap-1.5 text-xs transition cursor-pointer"
                    >
                        <span>🛒 Cart</span>
                        {cartCount > 0 && (
                            <span className="bg-[#a4d007] text-[#171a21] text-[10px] font-black rounded-full px-1.5 py-0.2 animate-pulse">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    <button className="hover:text-white transition">login</button>
                    <span className="text-[#3d4450]">|</span>
                    <button className="hover:text-white transition flex items-center gap-1">
                        language
                        <span className="text-[9px]">▼</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
