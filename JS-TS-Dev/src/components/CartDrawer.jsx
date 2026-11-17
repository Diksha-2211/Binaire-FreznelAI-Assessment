import React, { useState } from 'react';

export function CartDrawer({ isOpen, onClose, cartItems, onRemoveFromCart, currency, onClearCart }) {
    const [checkoutDone, setCheckoutDone] = useState(false);

    if (!isOpen) return null;

    const subtotal = cartItems.reduce((acc, item) => {
        return acc + (currency === 'INR' ? item.priceINR : item.priceUSD);
    }, 0);

    const formattedTotal = currency === 'INR'
        ? `₹${subtotal.toLocaleString('en-IN')}`
        : `$${subtotal.toFixed(2)}`;

    const handleCheckout = () => {
        setCheckoutDone(true);
        setTimeout(() => {
            onClearCart();
            setCheckoutDone(false);
            onClose();
        }, 2200);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs">
            <div className="bg-[#182330] border border-[#2a475e] max-w-xl w-full rounded shadow-2xl p-6 text-xs text-[#c6d4df] relative animate-fadeIn">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white text-lg font-bold cursor-pointer"
                >
                    ✕
                </button>

                {/* Steam Cart Header */}
                <div className="flex items-center gap-3 border-b border-[#2a475e] pb-4 mb-4">
                    <span className="text-2xl">🛒</span>
                    <div>
                        <h2 className="text-xl font-bold text-white uppercase tracking-wider">
                            YOUR SHOPPING CART
                        </h2>
                        <p className="text-[11px] text-[#8f98a0]">
                            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in cart
                        </p>
                    </div>
                </div>

                {checkoutDone ? (
                    <div className="py-12 text-center space-y-3">
                        <div className="w-16 h-16 bg-[#5c7e10] rounded-full mx-auto flex items-center justify-center text-white text-3xl">
                            ✓
                        </div>
                        <h3 className="text-xl font-bold text-white">Purchase Complete!</h3>
                        <p className="text-sm text-[#8f98a0]">
                            Cyberpunk 2077 has been added to your Steam Library. Night City awaits you, choom!
                        </p>
                    </div>
                ) : cartItems.length === 0 ? (
                    <div className="py-12 text-center text-gray-400 space-y-4">
                        <p className="text-sm">Your Steam shopping cart is empty.</p>
                        <button
                            onClick={onClose}
                            className="bg-[#212c3d] hover:bg-[#2e3e57] text-white px-5 py-2 rounded text-xs transition cursor-pointer"
                        >
                            Continue Browsing
                        </button>
                    </div>
                ) : (
                    <div>
                        {/* Cart items list */}
                        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-[#121c26] border border-[#23384a] rounded p-3 flex items-center justify-between gap-4"
                                >
                                    <div>
                                        <h4 className="text-white font-semibold text-sm">
                                            {item.title}
                                        </h4>
                                        <p className="text-[11px] text-[#8f98a0] mt-0.5">
                                            Platform: Windows PC
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-bold text-white">
                                            {currency === 'INR' ? `₹${item.priceINR.toLocaleString('en-IN')}` : `$${item.priceUSD.toFixed(2)}`}
                                        </span>
                                        <button
                                            onClick={() => onRemoveFromCart(item.id)}
                                            className="text-[#8f98a0] hover:text-[#e06666] text-xs underline cursor-pointer"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Total Bar */}
                        <div className="border-t border-[#2a475e] mt-6 pt-4 flex items-center justify-between">
                            <span className="text-sm text-[#8f98a0]">Estimated Total:</span>
                            <span className="text-xl font-bold text-white">{formattedTotal}</span>
                        </div>

                        {/* Checkout Action Buttons */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                            <button
                                onClick={onClose}
                                className="bg-[#212c3d] hover:bg-[#283b54] text-white px-4 py-2.5 rounded text-xs transition cursor-pointer"
                            >
                                Continue Shopping
                            </button>

                            <div className="flex gap-2">
                                <button
                                    onClick={handleCheckout}
                                    className="bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:brightness-110 text-white font-bold px-5 py-2.5 rounded text-xs transition cursor-pointer shadow-md"
                                >
                                    Purchase for myself
                                </button>
                                <button
                                    onClick={handleCheckout}
                                    className="bg-[#2a475e] hover:bg-[#395e80] text-white font-medium px-4 py-2.5 rounded text-xs transition cursor-pointer"
                                >
                                    Purchase as a gift
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
