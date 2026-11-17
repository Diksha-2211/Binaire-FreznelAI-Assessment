import React, { useState } from 'react';

export function ActionControls({ onWishlistToggle, isWishlisted }) {
    const [isFollowing, setIsFollowing] = useState(false);
    const [isIgnored, setIsIgnored] = useState(false);
    const [copiedShare, setCopiedShare] = useState(false);

    const handleShare = () => {
        navigator.clipboard?.writeText(window.location.href);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2000);
    };

    return (
        <div className="bg-[#1b2838] border-t border-b border-[#2a475e]/50 py-3 px-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Left Actions: Wishlist, Follow, Ignore */}
            <div className="flex flex-wrap items-center gap-2">
                <button
                    onClick={onWishlistToggle}
                    className={`px-3 py-1.5 rounded transition flex items-center gap-1.5 font-medium cursor-pointer shadow-sm ${
                        isWishlisted
                            ? 'bg-[#1a9fff] text-white shadow-[#1a9fff]/40'
                            : 'bg-[#212c3d] text-[#66c0f4] hover:bg-[#283b54] hover:text-white'
                    }`}
                >
                    <span>{isWishlisted ? '✓' : '★'}</span>
                    <span>{isWishlisted ? 'On Wishlist' : 'Add to your wishlist'}</span>
                </button>

                <button
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`px-3 py-1.5 rounded transition flex items-center gap-1 font-medium cursor-pointer ${
                        isFollowing
                            ? 'bg-[#2a475e] text-white'
                            : 'bg-[#212c3d] text-[#8f98a0] hover:bg-[#283b54] hover:text-white'
                    }`}
                >
                    <span>{isFollowing ? '✓' : '+'}</span>
                    <span>{isFollowing ? 'Following' : 'Follow'}</span>
                </button>

                <button
                    onClick={() => setIsIgnored(!isIgnored)}
                    className={`px-3 py-1.5 rounded transition font-medium cursor-pointer ${
                        isIgnored
                            ? 'bg-[#3d2020] text-[#e06666]'
                            : 'bg-[#212c3d] text-[#8f98a0] hover:bg-[#283b54] hover:text-white'
                    }`}
                >
                    {isIgnored ? 'Ignored ✕' : 'Ignore'}
                </button>
            </div>

            {/* Right Utility Actions */}
            <div className="flex items-center gap-2 text-[#8f98a0]">
                <button
                    onClick={handleShare}
                    className="bg-[#212c3d] hover:bg-[#283b54] hover:text-white px-3 py-1.5 rounded transition flex items-center gap-1 cursor-pointer"
                >
                    <span>🔗</span>
                    <span>{copiedShare ? 'Link Copied!' : 'Share'}</span>
                </button>

                <a
                    href="#hub"
                    className="bg-[#212c3d] hover:bg-[#283b54] hover:text-white px-3 py-1.5 rounded transition flex items-center gap-1 cursor-pointer"
                >
                    <span>💬</span>
                    <span>Community Hub</span>
                </a>
            </div>
        </div>
    );
}
