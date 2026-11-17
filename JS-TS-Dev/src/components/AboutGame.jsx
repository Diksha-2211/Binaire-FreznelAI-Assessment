import React, { useState } from 'react';

export function AboutGame() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="space-y-8 my-8 text-sm text-[#acb2b8] leading-relaxed">
            {/* Main Header */}
            <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#2a475e] pb-2 mb-4">
                    About This Game
                </h2>

                <div className={`space-y-6 relative ${!isExpanded ? 'max-h-[520px] overflow-hidden' : ''}`}>
                    <p className="text-base text-[#c6d4df] font-light leading-relaxed">
                        <strong className="text-white font-bold">Cyberpunk 2077</strong> is an open-world,
                        action-adventure RPG set in the dark future of Night City — a dangerous megalopolis
                        obsessed with power, glamour, and body modification.
                    </p>

                    {/* Feature 1 */}
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-wide uppercase text-[#66c0f4] mb-2">
                            CREATE YOUR OWN CYBERPUNK
                        </h3>
                        <p>
                            Become an urban outlaw equipped with cybernetic enhancements and build your legend
                            on the streets of Night City. Customize your character's cyberware, skillset, and playstyle,
                            and take on high-stakes jobs where your decisions shape the story and the world around you.
                        </p>
                    </div>

                    {/* Visual Banner */}
                    <div className="rounded overflow-hidden shadow-lg border border-[#2a475e]/40">
                        <img
                            src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg"
                            alt="Cyberpunk 2077 Night City"
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    {/* Feature 2 */}
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-wide uppercase text-[#66c0f4] mb-2">
                            EXPLORE THE CITY OF THE FUTURE
                        </h3>
                        <p>
                            Night City is packed to the brim with things to do, places to see, and people to meet.
                            And it’s up to you where to go, when to go, and how to get there. From the lavish penthouses
                            of City Center to the dust-blown outskirts of the Badlands, every district holds its own
                            secrets, dangers, and corporate intrigues.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-wide uppercase text-[#66c0f4] mb-2">
                            BUILD YOUR LEGEND
                        </h3>
                        <p>
                            Go on daring adventures and build relationships with unforgettable characters whose
                            fates are shaped by the choices you make. Partner up with the rebellious rockerboy
                            Johnny Silverhand (played by Keanu Reeves) as you search for a prototype biochip
                            that holds the key to immortality.
                        </p>
                    </div>

                    {/* Update 2.0 Box */}
                    <div className="bg-[#121c26] border-l-4 border-[#1a9fff] p-4 rounded-r">
                        <h4 className="text-white font-bold text-sm mb-1 uppercase">
                            PACKED WITH IMPROVEMENTS (UPDATE 2.0)
                        </h4>
                        <p className="text-xs text-[#8f98a0]">
                            Experience overhauled gameplay mechanics, completely revamped skill trees, tactical vehicle
                            combat, enhanced AI behavior, and a redesigned police system with relentless MaxTac squads.
                        </p>
                    </div>

                    {/* Fade Gradient overlay when collapsed */}
                    {!isExpanded && (
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1b2838] to-transparent pointer-events-none" />
                    )}
                </div>

                {/* Read More Toggle */}
                <div className="text-center mt-3">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="bg-[#212c3d] hover:bg-[#2e3e57] text-[#66c0f4] hover:text-white px-6 py-2 rounded text-xs font-semibold transition cursor-pointer"
                    >
                        {isExpanded ? 'SHOW LESS ▲' : 'READ MORE ▼'}
                    </button>
                </div>
            </div>

            {/* Mature Content Description */}
            <div className="bg-[#16202d] border border-[#2a475e]/50 p-4 rounded text-xs space-y-2">
                <h3 className="text-white font-bold uppercase tracking-wider text-xs">
                    MATURE CONTENT DESCRIPTION
                </h3>
                <p className="text-[#8f98a0]">
                    The developers describe the content like this:
                </p>
                <blockquote className="italic border-l-2 border-[#8f98a0] pl-3 text-[#c6d4df]">
                    "This game may contain content not appropriate for all ages, or may not be appropriate
                    for viewing at work: Nudity, Strong Violence, Blood and Gore, Suggestive Themes, Strong
                    Language, and Use of Drugs and Alcohol."
                </blockquote>
            </div>
        </div>
    );
}
