import React, { useState } from 'react';

export function GameDetailsSidebar({ gameData, onTagSelect, selectedTag }) {
    const [headerError, setHeaderError] = useState(false);
    const [showDeckDetails, setShowDeckDetails] = useState(false);

    return (
        <div className="bg-[#0e141b]/90 p-4 rounded-t flex flex-col justify-between text-xs text-[#8f98a0]">
            <div>
                {/* Main Header Capsule Image */}
                <div className="relative rounded overflow-hidden mb-3 shadow-md">
                    <img
                        src={headerError ? gameData.capsuleImage : gameData.headerImage}
                        alt={gameData.title}
                        onError={() => setHeaderError(true)}
                        className="w-full h-auto object-cover"
                    />
                </div>

                {/* Short Description */}
                <p className="text-[#c6d4df] leading-relaxed text-[13px] mb-4">
                    {gameData.summary}
                </p>

                {/* Reviews Meta Section */}
                <div className="space-y-2 border-t border-b border-[#2a475e]/40 py-3 mb-4">
                    <div className="flex items-start justify-between gap-2">
                        <span className="uppercase text-[11px] text-[#556772] font-semibold">
                            Recent Reviews:
                        </span>
                        <div className="text-right">
                            <span className="text-[#66c0f4] font-bold hover:underline cursor-pointer">
                                {gameData.reviews.recent.sentiment}
                            </span>
                            <span className="text-[11px] text-[#556772] ml-1">
                                ({gameData.reviews.recent.count})
                            </span>
                        </div>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                        <span className="uppercase text-[11px] text-[#556772] font-semibold">
                            All Reviews:
                        </span>
                        <div className="text-right">
                            <span className="text-[#66c0f4] font-bold hover:underline cursor-pointer">
                                {gameData.reviews.overall.sentiment}
                            </span>
                            <span className="text-[11px] text-[#556772] ml-1">
                                ({gameData.reviews.overall.count})
                            </span>
                        </div>
                    </div>
                </div>

                {/* Release Date, Dev, Publisher */}
                <div className="space-y-1.5 text-[12px] mb-4">
                    <div className="flex justify-between">
                        <span className="text-[#556772] uppercase text-[11px]">Release Date:</span>
                        <span className="text-[#8f98a0]">{gameData.releaseDate}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-[#556772] uppercase text-[11px]">Developer:</span>
                        <a href="#dev" className="text-[#66c0f4] hover:underline">
                            {gameData.developer}
                        </a>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-[#556772] uppercase text-[11px]">Publisher:</span>
                        <a href="#pub" className="text-[#66c0f4] hover:underline">
                            {gameData.publisher}
                        </a>
                    </div>
                </div>

                {/* Steam Deck Verified Badge */}
                <div className="bg-[#121c26] border border-[#2a475e]/60 rounded p-2.5 mb-4 relative">
                    <div
                        className="flex items-center justify-between cursor-pointer"
                        onClick={() => setShowDeckDetails(!showDeckDetails)}
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-[#1db954] flex items-center justify-center text-white text-[10px] font-bold">
                                ✓
                            </div>
                            <span className="text-[#dcdedf] font-bold text-xs">
                                Steam Deck Compatibility
                            </span>
                        </div>
                        <span className="text-[#1db954] font-bold text-xs uppercase flex items-center gap-1">
                            Verified
                            <span className="text-[9px] text-[#8f98a0]">
                                {showDeckDetails ? '▲' : '▼'}
                            </span>
                        </span>
                    </div>

                    {showDeckDetails && (
                        <div className="mt-2.5 pt-2 border-t border-[#2a475e]/40 text-[11px] text-[#acb2b8] space-y-1.5 animate-fadeIn">
                            {gameData.steamDeck.checklist.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-1.5">
                                    <span className="text-[#1db954]">✓</span>
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Tags Strip */}
            <div>
                <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[#556772] uppercase text-[11px]">
                        Popular user-defined tags:
                    </span>
                    <button className="text-[#66c0f4] hover:text-white text-xs font-bold px-1 bg-[#28394d] rounded">
                        +
                    </button>
                </div>
                <div className="flex flex-wrap gap-1">
                    {gameData.tags.slice(0, 10).map((tag) => {
                        const isSelected = selectedTag === tag;
                        return (
                            <button
                                key={tag}
                                onClick={() => onTagSelect(isSelected ? null : tag)}
                                className={`text-[11px] px-2 py-0.5 rounded cursor-pointer transition ${
                                    isSelected
                                        ? 'bg-[#1a9fff] text-white font-semibold'
                                        : 'bg-[#67c1f5]/20 text-[#67c1f5] hover:bg-[#67c1f5]/30'
                                }`}
                            >
                                {tag}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
