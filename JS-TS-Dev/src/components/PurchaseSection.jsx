import React from 'react';

export function PurchaseSection({ packages, currency, onAddToCart, cartItems }) {
    const formatPrice = (priceINR, priceUSD) => {
        if (currency === 'INR') {
            return `₹${priceINR.toLocaleString('en-IN')}`;
        }
        return `$${priceUSD.toFixed(2)}`;
    };

    return (
        <div className="space-y-6 my-8">
            {packages.map((pkg) => {
                const isInCart = cartItems.some(item => item.id === pkg.id);
                const discount = pkg.discountPercent || pkg.bundleDiscountPercent;
                const origPrice = formatPrice(pkg.originalPriceINR, pkg.originalPriceUSD);
                const currentPrice = formatPrice(pkg.priceINR, pkg.priceUSD);

                return (
                    <div
                        key={pkg.id}
                        className="relative bg-gradient-to-r from-[#213245] via-[#1b2838] to-[#16202d] border border-[#2a475e]/70 rounded p-4 shadow-xl"
                    >
                        {/* Special Sale / Midweek Deal Ribbon */}
                        {pkg.badge && (
                            <div className="inline-block bg-[#000000]/60 text-[#a4d007] text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider mb-2 border border-[#a4d007]/30">
                                {pkg.badge} - <span className="text-[#c6d4df]">{pkg.discountEnds}</span>
                            </div>
                        )}

                        {/* Bundle Badge */}
                        {pkg.isBundle && (
                            <div className="inline-block bg-[#1a9fff]/20 text-[#66c0f4] text-[11px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2 border border-[#1a9fff]/40">
                                BUNDLE (?)
                            </div>
                        )}

                        {/* DLC Requirement Notice */}
                        {pkg.requiresBase && (
                            <div className="text-[11px] text-[#e5a83b] mb-1 font-semibold flex items-center gap-1">
                                <span>⚠️</span>
                                <span>Downloadable Content: This content requires the base game Cyberpunk 2077 on Steam in order to play.</span>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4">
                            {/* Title & Platforms */}
                            <div>
                                <h3 className="text-xl font-bold text-white tracking-wide">
                                    {pkg.title}
                                </h3>
                                <p className="text-xs text-[#8f98a0] mt-1 max-w-xl">
                                    {pkg.description}
                                </p>

                                {pkg.isBundle && pkg.items && (
                                    <div className="mt-2 text-xs text-[#acb2b8]">
                                        <span className="font-semibold text-white">Includes 2 items: </span>
                                        {pkg.items.join(', ')}
                                    </div>
                                )}
                            </div>

                            {/* Windows platform icon + Price Box + Add to Cart Button */}
                            <div className="flex items-center gap-3 ml-auto">
                                {/* Windows Icon */}
                                <div className="text-gray-400" title="Available on Windows">
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 16 16">
                                        <path d="M6.555 1.375 0 2.237v5.45h6.555V1.375zM0 8.318v5.45l6.555.862V8.318H0zm7.273-7.054V7.69H16V0L7.273 1.264zM16 8.318H7.273v6.418L16 16V8.318z"/>
                                    </svg>
                                </div>

                                {/* Steam Price Tag Bar */}
                                <div className="bg-[#000000] rounded flex items-center p-0.5 border border-[#000000] shadow-md">
                                    {/* Green Discount Pill */}
                                    {discount && (
                                        <div className="bg-[#4c6b22] text-[#a4d007] font-black text-sm px-2 py-1.5 rounded-l">
                                            -{discount}%
                                        </div>
                                    )}

                                    {/* Pricing Digits */}
                                    <div className="px-2.5 py-1 text-right flex flex-col justify-center">
                                        {discount && (
                                            <span className="text-[10px] text-[#738895] line-through leading-none">
                                                {origPrice}
                                            </span>
                                        )}
                                        <span className={`text-sm font-bold leading-tight ${discount ? 'text-[#a4d007]' : 'text-white'}`}>
                                            {currentPrice}
                                        </span>
                                    </div>

                                    {/* Add to Cart Button */}
                                    <button
                                        onClick={() => onAddToCart(pkg)}
                                        className={`px-4 py-2 text-xs font-bold rounded-r transition cursor-pointer select-none active:scale-95 ${
                                            isInCart
                                                ? 'bg-[#2a475e] text-white hover:bg-[#3b5d7a]'
                                                : 'bg-gradient-to-r from-[#75b022] to-[#588a1b] text-white hover:brightness-110 shadow-sm'
                                        }`}
                                    >
                                        {isInCart ? 'In Cart ✓' : 'Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
