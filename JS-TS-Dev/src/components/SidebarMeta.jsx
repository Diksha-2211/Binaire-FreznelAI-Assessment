import React, { useState } from 'react';

export function SidebarMeta({ features, languages, achievements, metacriticScore }) {
    const [showAllLanguages, setShowAllLanguages] = useState(false);

    const displayedLanguages = showAllLanguages ? languages : languages.slice(0, 5);

    return (
        <aside className="space-y-6 text-xs text-[#8f98a0]">
            {/* Steam Features Checklist */}
            <div className="bg-[#121c26] border border-[#2a475e]/50 rounded p-4">
                <div className="space-y-2.5">
                    {features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 hover:text-white transition cursor-pointer">
                            <span className="text-[#66c0f4] text-sm">🎮</span>
                            <span className="text-[#c6d4df]">{feat}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Achievements Showcase */}
            <div className="bg-[#121c26] border border-[#2a475e]/50 rounded p-4 space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-white font-bold uppercase tracking-wider text-xs">
                        Includes 44 Steam Achievements
                    </span>
                    <a href="#achievements" className="text-[#66c0f4] hover:underline text-[11px]">
                        View all
                    </a>
                </div>

                <div className="flex items-center gap-2 overflow-hidden py-1">
                    {achievements.map((ach) => (
                        <div
                            key={ach.id}
                            title={`${ach.name}: ${ach.desc} (${ach.rarity})`}
                            className="w-11 h-11 bg-[#1b2838] border border-[#2a475e] rounded flex items-center justify-center text-xl hover:border-[#66c0f4] hover:scale-105 transition cursor-pointer shadow"
                        >
                            {ach.icon}
                        </div>
                    ))}
                    <div className="w-11 h-11 bg-[#1b2838] border border-[#2a475e] rounded flex items-center justify-center text-xs text-[#66c0f4] font-bold">
                        +39
                    </div>
                </div>
            </div>

            {/* Metacritic Score */}
            <div className="bg-[#121c26] border border-[#2a475e]/50 rounded p-4 flex items-center justify-between">
                <div>
                    <span className="text-white font-bold block text-sm">Metacritic</span>
                    <span className="text-[11px] text-[#8f98a0]">Read critic reviews</span>
                </div>
                <div className="w-11 h-11 bg-[#66cc33] text-black font-black text-xl flex items-center justify-center rounded font-mono shadow">
                    {metacriticScore}
                </div>
            </div>

            {/* Languages Matrix Table */}
            <div className="bg-[#121c26] border border-[#2a475e]/50 rounded p-4 space-y-3">
                <h4 className="text-white font-bold uppercase text-xs">
                    Languages
                </h4>

                <div className="overflow-x-auto">
                    <table className="w-full text-[11px] text-left">
                        <thead>
                            <tr className="border-b border-[#2a475e]/40 text-[#556772]">
                                <th className="pb-1.5 font-normal">Language</th>
                                <th className="pb-1.5 font-normal text-center">UI</th>
                                <th className="pb-1.5 font-normal text-center">Audio</th>
                                <th className="pb-1.5 font-normal text-center">Subtitles</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2a475e]/20 text-[#c6d4df]">
                            {displayedLanguages.map((lang, idx) => (
                                <tr key={idx} className="hover:bg-[#1b2838]/50">
                                    <td className="py-1">{lang.name}</td>
                                    <td className="py-1 text-center text-[#66c0f4]">{lang.interface ? '✔' : ''}</td>
                                    <td className="py-1 text-center text-[#66c0f4]">{lang.audio ? '✔' : ''}</td>
                                    <td className="py-1 text-center text-[#66c0f4]">{lang.subtitles ? '✔' : ''}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <button
                    onClick={() => setShowAllLanguages(!showAllLanguages)}
                    className="text-[#66c0f4] hover:underline text-[11px] font-semibold cursor-pointer"
                >
                    {showAllLanguages ? 'Show fewer languages ▲' : `See all ${languages.length} supported languages ▼`}
                </button>
            </div>

            {/* External / Game Links */}
            <div className="bg-[#121c26] border border-[#2a475e]/50 rounded p-4 space-y-2">
                <a href="https://www.cyberpunk.net" target="_blank" rel="noreferrer" className="block text-[#66c0f4] hover:underline">
                    🌐 Visit the website
                </a>
                <a href="#updates" className="block text-[#66c0f4] hover:underline">
                    📜 View update history
                </a>
                <a href="#news" className="block text-[#66c0f4] hover:underline">
                    📰 Read related news
                </a>
                <a href="#discussions" className="block text-[#66c0f4] hover:underline">
                    👥 View community discussions
                </a>
                <a href="#workshop" className="block text-[#66c0f4] hover:underline">
                    🔧 Find Community Workshop
                </a>
            </div>
        </aside>
    );
}
