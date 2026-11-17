import React from 'react';

export function DlcSection({ dlcList, currency, onAddToCart }) {
    return (
        <div className="bg-[#1b2838] border border-[#2a475e]/60 rounded p-5 my-8">
            <div className="flex items-center justify-between border-b border-[#2a475e]/60 pb-3 mb-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Content For This Game
                </h3>
                <span className="text-xs text-[#66c0f4] hover:underline cursor-pointer">
                    Browse all ({dlcList.length})
                </span>
            </div>

            <div className="space-y-2.5">
                {dlcList.map((dlc) => (
                    <div
                        key={dlc.id}
                        className="bg-[#16202d] hover:bg-[#1f2e40] transition rounded p-2.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                        <div className="flex items-center gap-3">
                            <img
                                src={dlc.image}
                                alt={dlc.title}
                                className="w-24 h-11 object-cover rounded"
                            />
                            <div>
                                <h4 className="text-white font-semibold text-sm hover:text-[#66c0f4] cursor-pointer">
                                    {dlc.title}
                                </h4>
                                <div className="flex items-center gap-2 text-[11px] text-[#8f98a0] mt-0.5">
                                    <span className="bg-[#28394d] px-1.5 py-0.2 rounded text-[10px] text-[#c6d4df]">
                                        {dlc.tag}
                                    </span>
                                    <span>Released: {dlc.releaseDate}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                            {dlc.isFree ? (
                                <span className="bg-[#5c7e10] text-white font-bold px-3 py-1 rounded text-xs">
                                    Free
                                </span>
                            ) : (
                                <div className="flex items-center gap-2 bg-[#000000] p-1 rounded">
                                    {dlc.discountPercent && (
                                        <span className="bg-[#4c6b22] text-[#a4d007] font-bold px-1.5 py-0.5 rounded text-xs">
                                            -{dlc.discountPercent}%
                                        </span>
                                    )}
                                    <span className="text-white font-bold px-2 text-xs">
                                        {currency === 'INR' ? `₹${dlc.priceINR}` : `$${dlc.priceUSD}`}
                                    </span>
                                </div>
                            )}

                            <button
                                onClick={() => {
                                    if (!dlc.isFree) {
                                        onAddToCart({
                                            id: `dlc-${dlc.id}`,
                                            title: dlc.title,
                                            priceINR: dlc.priceINR,
                                            priceUSD: dlc.priceUSD
                                        });
                                    }
                                }}
                                className="bg-[#2a475e] hover:bg-[#3b5e7d] text-white px-3 py-1.5 rounded transition text-xs font-semibold cursor-pointer"
                            >
                                {dlc.isFree ? 'Download' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
