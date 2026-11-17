import React, { useState } from 'react';

export function SystemRequirements({ requirements }) {
    const [activeTab, setActiveTab] = useState('windows');
    const [specTier, setSpecTier] = useState('standard'); // 'standard' or 'rayTracing'

    const winReq = requirements.windows;

    return (
        <div className="my-8">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#2a475e] pb-2 mb-4">
                System Requirements
            </h2>

            {/* Platform & Tier Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setActiveTab('windows')}
                        className={`text-xs font-bold px-3 py-1.5 rounded cursor-pointer transition ${
                            activeTab === 'windows'
                                ? 'bg-[#2a475e] text-white'
                                : 'bg-[#16202d] text-[#8f98a0] hover:text-white'
                        }`}
                    >
                        Windows
                    </button>
                    <button
                        onClick={() => setActiveTab('steamos')}
                        className={`text-xs font-bold px-3 py-1.5 rounded cursor-pointer transition ${
                            activeTab === 'steamos'
                                ? 'bg-[#2a475e] text-white'
                                : 'bg-[#16202d] text-[#8f98a0] hover:text-white'
                        }`}
                    >
                        SteamOS + Linux
                    </button>
                </div>

                {/* Ray Tracing Preset Toggle */}
                <div className="flex items-center gap-1 bg-[#121c26] p-1 rounded border border-[#2a475e]/60 text-xs">
                    <button
                        onClick={() => setSpecTier('standard')}
                        className={`px-3 py-1 rounded transition cursor-pointer font-medium ${
                            specTier === 'standard'
                                ? 'bg-[#1a9fff] text-white font-bold'
                                : 'text-[#8f98a0] hover:text-white'
                        }`}
                    >
                        Standard (Non-RT)
                    </button>
                    <button
                        onClick={() => setSpecTier('rayTracing')}
                        className={`px-3 py-1 rounded transition cursor-pointer font-medium ${
                            specTier === 'rayTracing'
                                ? 'bg-[#1a9fff] text-white font-bold'
                                : 'text-[#8f98a0] hover:text-white'
                        }`}
                    >
                        Ray Tracing Overdrive
                    </button>
                </div>
            </div>

            {/* Specs Grid */}
            <div className="bg-[#121c26] border border-[#2a475e]/60 rounded p-5 text-xs text-[#acb2b8]">
                {activeTab === 'steamos' ? (
                    <div className="space-y-3">
                        <p className="text-white font-semibold">
                            Tested on SteamOS 3.5+ (Proton 8.0 / Proton Experimental)
                        </p>
                        <p>
                            Cyberpunk 2077 runs natively through Proton on Steam Deck and SteamOS desktop installations.
                            Update 2.0 and Phantom Liberty include a customized Steam Deck graphics preset.
                        </p>
                        <div className="text-[11px] text-[#8f98a0] space-y-1">
                            <p>Target: 800p / 720p 30-40 FPS with FSR 2.1 Quality</p>
                            <p>Storage: MicroSD or Internal NVMe SSD</p>
                        </div>
                    </div>
                ) : specTier === 'standard' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Minimum Column */}
                        <div className="space-y-2.5">
                            <h4 className="text-white font-bold text-sm uppercase text-[#e5a83b]">
                                MINIMUM:
                            </h4>
                            <p className="text-[11px] text-[#8f98a0]">
                                Target: {winReq.minimum.preset}
                            </p>
                            <p><strong className="text-white">OS:</strong> {winReq.minimum.os}</p>
                            <p><strong className="text-white">Processor:</strong> {winReq.minimum.processor}</p>
                            <p><strong className="text-white">Memory:</strong> {winReq.minimum.memory}</p>
                            <p><strong className="text-white">Graphics:</strong> {winReq.minimum.graphics}</p>
                            <p><strong className="text-white">DirectX:</strong> {winReq.minimum.directx}</p>
                            <p><strong className="text-white">Storage:</strong> {winReq.minimum.storage}</p>
                            <p className="text-[11px] text-[#8f98a0] mt-2 italic">
                                {winReq.minimum.additionalNotes}
                            </p>
                        </div>

                        {/* Recommended Column */}
                        <div className="space-y-2.5">
                            <h4 className="text-white font-bold text-sm uppercase text-[#1db954]">
                                RECOMMENDED:
                            </h4>
                            <p className="text-[11px] text-[#8f98a0]">
                                Target: {winReq.recommended.preset}
                            </p>
                            <p><strong className="text-white">OS:</strong> {winReq.recommended.os}</p>
                            <p><strong className="text-white">Processor:</strong> {winReq.recommended.processor}</p>
                            <p><strong className="text-white">Memory:</strong> {winReq.recommended.memory}</p>
                            <p><strong className="text-white">Graphics:</strong> {winReq.recommended.graphics}</p>
                            <p><strong className="text-white">DirectX:</strong> {winReq.recommended.directx}</p>
                            <p><strong className="text-white">Storage:</strong> {winReq.recommended.storage}</p>
                            <p className="text-[11px] text-[#8f98a0] mt-2 italic">
                                {winReq.recommended.additionalNotes}
                            </p>
                        </div>
                    </div>
                ) : (
                    /* Ray Tracing Overdrive Column */
                    <div className="space-y-3">
                        <h4 className="text-white font-bold text-sm uppercase text-[#66c0f4]">
                            RAY TRACING OVERDRIVE & PATH TRACING:
                        </h4>
                        <p className="text-[11px] text-[#8f98a0]">
                            Target: {winReq.rayTracing.preset}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                            <p><strong className="text-white">OS:</strong> {winReq.rayTracing.os}</p>
                            <p><strong className="text-white">Processor:</strong> {winReq.rayTracing.processor}</p>
                            <p><strong className="text-white">Memory:</strong> {winReq.rayTracing.memory}</p>
                            <p><strong className="text-white">Graphics:</strong> {winReq.rayTracing.graphics}</p>
                            <p><strong className="text-white">DirectX:</strong> {winReq.rayTracing.directx}</p>
                            <p><strong className="text-white">Storage:</strong> {winReq.rayTracing.storage}</p>
                        </div>
                        <p className="text-[11px] text-[#8f98a0] mt-2 italic">
                            {winReq.rayTracing.additionalNotes}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
