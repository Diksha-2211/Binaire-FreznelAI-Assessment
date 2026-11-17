import React from 'react';

export function SteamFooter() {
    return (
        <footer className="w-full bg-[#171a21] border-t border-[#2a475e]/60 mt-16 text-[#8f98a0] text-xs font-sans">
            <div className="max-w-[1140px] mx-auto px-4 py-8">
                {/* Rule Divider */}
                <div className="border-t border-[#363f4c] pt-6 mb-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                        {/* Valve & Steam Brand Logos */}
                        <div className="flex items-center gap-6">
                            <span className="text-xl font-black tracking-widest text-[#dcdedf]">
                                VALVE
                            </span>
                            <div className="flex items-center gap-2">
                                <svg className="w-7 h-7 fill-[#c6d4df]" viewBox="0 0 40 40">
                                    <path d="M20 2C10.06 2 2 10.06 2 20c0 7.85 5.04 14.53 12.13 16.94l4.63-6.72a6.47 6.47 0 01-.6-2.72c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5-2.91 6.5-6.5 6.5c-.88 0-1.72-.18-2.48-.5l-4.73 6.87A17.93 17.93 0 0020 38c9.94 0 18-8.06 18-18S29.94 2 20 2zm4.66 28.5a4.01 4.01 0 110-8.02 4.01 4.01 0 010 8.02z" />
                                </svg>
                                <span className="text-lg font-bold tracking-wider text-white">STEAM</span>
                            </div>
                        </div>

                        {/* Legal Disclaimers */}
                        <div className="text-[11px] leading-relaxed text-[#8f98a0] text-center sm:text-right">
                            <p>© 2026 Valve Corporation. All rights reserved.</p>
                            <p>All trademarks are property of their respective owners in the US and other countries.</p>
                            <p>VAT included in all prices where applicable.</p>
                        </div>
                    </div>
                </div>

                {/* Valve Policy Links */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 border-t border-b border-[#2a475e]/30 py-3 text-[11px] text-[#c6d4df]">
                    <a href="#privacy" className="hover:text-white transition">Privacy Policy</a>
                    <span>|</span>
                    <a href="#legal" className="hover:text-white transition">Legal</a>
                    <span>|</span>
                    <a href="#subscriber" className="hover:text-white transition">Steam Subscriber Agreement</a>
                    <span>|</span>
                    <a href="#refunds" className="hover:text-white transition">Refunds</a>
                    <span>|</span>
                    <a href="#cookies" className="hover:text-white transition">Cookies</a>
                </div>

                {/* Secondary Navigation Links */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6 mt-6 text-[11px] text-[#8f98a0]">
                    <a href="#about-valve" className="hover:text-white transition">About Valve</a>
                    <a href="#steamworks" className="hover:text-white transition">Steamworks</a>
                    <a href="#jobs" className="hover:text-white transition">Jobs</a>
                    <a href="#distribution" className="hover:text-white transition">Steam Distribution</a>
                    <a href="#support" className="hover:text-white transition">Support</a>
                    <a href="#cards" className="hover:text-white transition">Gift Cards</a>
                    <a href="https://facebook.com" className="hover:text-white transition">Facebook</a>
                    <a href="https://twitter.com" className="hover:text-white transition">Twitter / X</a>
                </div>
            </div>
        </footer>
    );
}
