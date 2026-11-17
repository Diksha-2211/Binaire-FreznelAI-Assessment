import React, { useState } from 'react';
import { cyberpunkData } from './data/cyberpunkData';
import { SteamHeader } from './components/SteamHeader';
import { StoreNav } from './components/StoreNav';
import { MediaShowcase } from './components/MediaShowcase';
import { GameDetailsSidebar } from './components/GameDetailsSidebar';
import { ActionControls } from './components/ActionControls';
import { PurchaseSection } from './components/PurchaseSection';
import { CartDrawer } from './components/CartDrawer';
import { DlcSection } from './components/DlcSection';
import { AboutGame } from './components/AboutGame';
import { SystemRequirements } from './components/SystemRequirements';
import { SidebarMeta } from './components/SidebarMeta';
import { ReviewsSection } from './components/ReviewsSection';
import { SteamFooter } from './components/SteamFooter';

function App() {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [currency, setCurrency] = useState('INR');
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [selectedTag, setSelectedTag] = useState(null);
    const [toastMessage, setToastMessage] = useState(null);

    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const handleAddToCart = (pkg) => {
        if (!cartItems.some(item => item.id === pkg.id)) {
            setCartItems(prev => [...prev, pkg]);
            showToast(`Added "${pkg.title}" to your Steam cart!`);
        } else {
            showToast(`"${pkg.title}" is already in your cart.`);
        }
        setIsCartOpen(true);
    };

    const handleRemoveFromCart = (pkgId) => {
        setCartItems(prev => prev.filter(item => item.id !== pkgId));
    };

    const handleClearCart = () => {
        setCartItems([]);
    };

    const handleWishlistToggle = () => {
        const nextState = !isWishlisted;
        setIsWishlisted(nextState);
        showToast(nextState ? 'Cyberpunk 2077 added to your Steam Wishlist!' : 'Removed from your Wishlist.');
    };

    return (
        <div className="min-h-screen bg-[#1b2838] text-[#c7d5e0] relative selection:bg-[#66c0f4] selection:text-[#171a21]">
            {/* Ambient Background Glow Banner */}
            <div
                className="absolute top-0 left-0 right-0 h-[650px] bg-no-repeat bg-top bg-cover opacity-15 pointer-events-none"
                style={{
                    backgroundImage: `url(${cyberpunkData.heroImage})`,
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)'
                }}
            />

            {/* Global Steam Header */}
            <SteamHeader
                cartCount={cartItems.length}
                onOpenCart={() => setIsCartOpen(true)}
                currency={currency}
                onCurrencyChange={setCurrency}
            />

            {/* Sub Store Navigation Bar with Breadcrumbs */}
            <StoreNav
                breadcrumbs={cyberpunkData.breadcrumbs}
                gameTitle={cyberpunkData.title}
            />

            {/* Notification Toast */}
            {toastMessage && (
                <div className="fixed bottom-6 right-6 z-50 bg-[#1a9fff] text-white px-5 py-3 rounded shadow-2xl font-semibold text-xs flex items-center gap-2 animate-fadeIn border border-white/20">
                    <span>🔔</span>
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Main Store Content Container */}
            <main className="relative max-w-[1140px] mx-auto px-4 pt-4 pb-16">
                {/* Game Title Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h1 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                        {cyberpunkData.title}
                    </h1>

                    <a
                        href="#community"
                        className="bg-[#212c3d] hover:bg-[#283b54] text-[#66c0f4] hover:text-white text-xs px-3.5 py-1.5 rounded transition font-medium cursor-pointer shadow-sm"
                    >
                        Community Hub
                    </a>
                </div>

                {/* Top Showcase Grid: Media Carousel on Left, Summary Card on Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#0e141b]/80 border border-[#2a475e]/40 rounded shadow-2xl overflow-hidden">
                    <div className="lg:col-span-8">
                        <MediaShowcase mediaList={cyberpunkData.media} />
                    </div>
                    <div className="lg:col-span-4">
                        <GameDetailsSidebar
                            gameData={cyberpunkData}
                            onTagSelect={setSelectedTag}
                            selectedTag={selectedTag}
                        />
                    </div>
                </div>

                {/* Steam Actions Bar (Wishlist, Follow, Ignore, Share) */}
                <ActionControls
                    onWishlistToggle={handleWishlistToggle}
                    isWishlisted={isWishlisted}
                />

                {/* Announcement Banner */}
                <div className="my-6 bg-gradient-to-r from-[#175082]/60 to-[#1b2838] border-l-4 border-[#66c0f4] p-3.5 rounded-r text-xs flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <span className="text-xl">🚀</span>
                        <div>
                            <strong className="text-white block font-semibold">
                                Cyberpunk 2077: Phantom Liberty & Patch 2.13 Now Available!
                            </strong>
                            <span className="text-[#8f98a0]">
                                Experience the spy-thriller expansion in Dogtown alongside Keanu Reeves and Idris Elba.
                            </span>
                        </div>
                    </div>
                    <a
                        href="#packages"
                        className="bg-[#1a9fff] hover:bg-[#2283cc] text-white px-3 py-1.5 rounded text-xs font-bold transition flex-shrink-0"
                    >
                        View Offers
                    </a>
                </div>

                {/* Layout: Main Column & Right Column */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
                    {/* Left & Center Main Content Area (8 Cols) */}
                    <div className="lg:col-span-8">
                        {/* Buy Packages & Bundles */}
                        <div id="packages">
                            <PurchaseSection
                                packages={cyberpunkData.packages}
                                currency={currency}
                                onAddToCart={handleAddToCart}
                                cartItems={cartItems}
                            />
                        </div>

                        {/* DLC Showcase */}
                        <DlcSection
                            dlcList={cyberpunkData.dlcList}
                            currency={currency}
                            onAddToCart={handleAddToCart}
                        />

                        {/* Recent Events & Announcements */}
                        <div className="my-8 bg-[#16202d] border border-[#2a475e]/60 rounded p-5">
                            <div className="flex items-center justify-between border-b border-[#2a475e]/60 pb-3 mb-4">
                                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                                    Recent Events & Announcements
                                </h3>
                                <a href="#all-events" className="text-xs text-[#66c0f4] hover:underline">
                                    View all
                                </a>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {cyberpunkData.newsAnnouncements.map((news) => (
                                    <div
                                        key={news.id}
                                        className="bg-[#121c26] hover:bg-[#1a2736] transition p-3.5 rounded border border-[#2a475e]/40 flex flex-col justify-between cursor-pointer"
                                    >
                                        <div>
                                            <span className="text-[10px] uppercase font-bold text-[#66c0f4] tracking-wider block mb-1">
                                                {news.type}
                                            </span>
                                            <h4 className="text-white font-semibold text-xs mb-2 leading-snug">
                                                {news.title}
                                            </h4>
                                            <p className="text-[11px] text-[#8f98a0] line-clamp-3">
                                                {news.summary}
                                            </p>
                                        </div>
                                        <span className="text-[10px] text-[#556772] mt-3 block">
                                            {news.date}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* About This Game */}
                        <AboutGame />

                        {/* System Requirements */}
                        <SystemRequirements requirements={cyberpunkData.systemRequirements} />

                        {/* Customer Reviews Section */}
                        <ReviewsSection initialReviews={cyberpunkData.customerReviews} />
                    </div>

                    {/* Right Metadata Column (4 Cols) */}
                    <div className="lg:col-span-4">
                        <SidebarMeta
                            features={cyberpunkData.features}
                            languages={cyberpunkData.languages}
                            achievements={cyberpunkData.achievements}
                            metacriticScore={cyberpunkData.metacriticScore}
                        />
                    </div>
                </div>
            </main>

            {/* Shopping Cart Drawer / Modal */}
            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
                currency={currency}
                onClearCart={handleClearCart}
            />

            {/* Steam Footer */}
            <SteamFooter />
        </div>
    );
}

export default App;
