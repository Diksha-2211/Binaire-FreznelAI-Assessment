import React, { useState, useRef } from 'react';

export function MediaShowcase({ mediaList }) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [imageErrors, setImageErrors] = useState({});
    const filmstripRef = useRef(null);

    const activeItem = mediaList[selectedIndex] || mediaList[0];

    const scrollFilmstrip = (direction) => {
        if (filmstripRef.current) {
            const scrollAmount = direction === 'left' ? -260 : 260;
            filmstripRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const handleImageError = (id) => {
        setImageErrors(prev => ({ ...prev, [id]: true }));
    };

    return (
        <div className="bg-[#000000]/60 p-3 rounded-t shadow-2xl">
            {/* Main Stage Display (16:9 Aspect Ratio) */}
            <div className="relative aspect-video bg-black rounded overflow-hidden shadow-inner group">
                {activeItem.type === 'video' ? (
                    <iframe
                        key={activeItem.id}
                        src={activeItem.embedUrl}
                        title={activeItem.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                ) : (
                    <div className="relative w-full h-full cursor-pointer" onClick={() => setIsFullscreen(true)}>
                        <img
                            src={imageErrors[activeItem.id] ? activeItem.fallback : activeItem.url}
                            alt={activeItem.title}
                            onError={() => handleImageError(activeItem.id)}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <div className="absolute bottom-2 right-2 bg-black/75 hover:bg-black text-white text-xs px-2.5 py-1 rounded flex items-center gap-1.5 opacity-90 transition">
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 16 16">
                                <path d="M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4A1.5 1.5 0 0 1 1.5 0h4a.5.5 0 0 1 0 1h-4zM10 .5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 16 1.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5zM.5 10a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 0 14.5v-4a.5.5 0 0 1 .5-.5zm15 0a.5.5 0 0 1 .5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5z"/>
                            </svg>
                            View Fullscreen
                        </div>
                    </div>
                )}
            </div>

            {/* Media Title Banner */}
            <div className="flex items-center justify-between text-xs text-[#8f98a0] py-2 px-1">
                <span className="font-semibold text-[#c6d4df] truncate max-w-[80%]">
                    {activeItem.title}
                </span>
                <span className="text-[11px]">
                    {selectedIndex + 1} of {mediaList.length}
                </span>
            </div>

            {/* Filmstrip Carousel Bar */}
            <div className="relative flex items-center mt-1">
                {/* Scroll Left Button */}
                <button
                    onClick={() => scrollFilmstrip('left')}
                    aria-label="Previous thumbnails"
                    className="absolute left-0 z-10 h-full px-1.5 bg-[#171a21]/90 hover:bg-[#2a475e] text-white flex items-center justify-center transition border border-[#2a475e]/50 cursor-pointer"
                >
                    &#9664;
                </button>

                {/* Filmstrip items */}
                <div
                    ref={filmstripRef}
                    className="flex gap-2 overflow-x-auto scroll-smooth py-1 px-7 no-scrollbar select-none"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {mediaList.map((item, index) => {
                        const isSelected = index === selectedIndex;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setSelectedIndex(index)}
                                className={`relative flex-shrink-0 w-28 h-16 rounded overflow-hidden border-2 transition-all cursor-pointer group ${
                                    isSelected
                                        ? 'border-[#66c0f4] ring-2 ring-[#66c0f4]/50 scale-[1.02]'
                                        : 'border-[#1b2838] opacity-60 hover:opacity-100 hover:border-[#417b9b]'
                                }`}
                            >
                                <img
                                    src={
                                        item.type === 'video'
                                            ? item.thumbnail
                                            : imageErrors[item.id] ? item.fallback : item.url
                                    }
                                    alt={item.title}
                                    onError={() => handleImageError(item.id)}
                                    className="w-full h-full object-cover"
                                />

                                {item.type === 'video' && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                                        <div className="w-6 h-6 rounded-full bg-[#1a9fff]/90 flex items-center justify-center text-white text-[10px] pl-0.5 shadow-md">
                                            ▶
                                        </div>
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Scroll Right Button */}
                <button
                    onClick={() => scrollFilmstrip('right')}
                    aria-label="Next thumbnails"
                    className="absolute right-0 z-10 h-full px-1.5 bg-[#171a21]/90 hover:bg-[#2a475e] text-white flex items-center justify-center transition border border-[#2a475e]/50 cursor-pointer"
                >
                    &#9654;
                </button>
            </div>

            {/* Lightbox Modal for Fullscreen View */}
            {isFullscreen && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 backdrop-blur-sm"
                    onClick={() => setIsFullscreen(false)}
                >
                    <div className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsFullscreen(false)}
                            className="absolute -top-10 right-0 text-white text-2xl hover:text-[#66c0f4] cursor-pointer"
                        >
                            ✕ Close
                        </button>
                        <img
                            src={imageErrors[activeItem.id] ? activeItem.fallback : activeItem.url}
                            alt={activeItem.title}
                            className="max-h-[80vh] w-auto object-contain rounded shadow-2xl"
                        />
                        <p className="text-white text-sm mt-3 font-semibold text-center">
                            {activeItem.title}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
