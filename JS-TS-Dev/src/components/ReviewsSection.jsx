import React, { useState } from 'react';

export function ReviewsSection({ initialReviews }) {
    const [reviews, setReviews] = useState(initialReviews);
    const [filterSentiment, setFilterSentiment] = useState('all'); // 'all', 'positive', 'negative'
    const [userVotes, setUserVotes] = useState({}); // { [revId]: 'yes' | 'no' | 'funny' }

    // State for writing a new review
    const [showWriteForm, setShowWriteForm] = useState(false);
    const [newAuthor, setNewAuthor] = useState('');
    const [newContent, setNewContent] = useState('');
    const [newRecommended, setNewRecommended] = useState(true);
    const [newHours, setNewHours] = useState('48.5');

    const handleVote = (revId, type) => {
        if (userVotes[revId] === type) return;

        setReviews(prev => prev.map(rev => {
            if (rev.id === revId) {
                return {
                    ...rev,
                    helpfulCount: type === 'yes' ? rev.helpfulCount + 1 : rev.helpfulCount,
                    funnyCount: type === 'funny' ? rev.funnyCount + 1 : rev.funnyCount
                };
            }
            return rev;
        }));

        setUserVotes(prev => ({ ...prev, [revId]: type }));
    };

    const handleAddReview = (e) => {
        e.preventDefault();
        if (!newContent.trim()) return;

        const newRev = {
            id: `user-rev-${Date.now()}`,
            author: newAuthor.trim() || 'NightCityMercenary',
            avatarColor: 'bg-rose-600',
            recommended: newRecommended,
            playtimeHours: parseFloat(newHours) || 25.0,
            playtimeAtReview: parseFloat(newHours) || 25.0,
            datePosted: 'Just now',
            helpfulCount: 1,
            funnyCount: 0,
            awards: ['🌟 Community Choice'],
            content: newContent
        };

        setReviews([newRev, ...reviews]);
        setNewContent('');
        setShowWriteForm(false);
    };

    const filteredReviews = reviews.filter(rev => {
        if (filterSentiment === 'positive') return rev.recommended === true;
        if (filterSentiment === 'negative') return rev.recommended === false;
        return true;
    });

    return (
        <div className="my-10 text-xs">
            {/* Header Title with Steam Styling */}
            <div className="flex flex-wrap items-center justify-between border-b border-[#2a475e] pb-3 mb-6 gap-3">
                <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                        Customer Reviews
                    </h2>
                    <p className="text-[#8f98a0] mt-0.5">
                        Overall Reviews: <strong className="text-[#66c0f4]">Very Positive</strong> (683,412 reviews)
                    </p>
                </div>

                <button
                    onClick={() => setShowWriteForm(!showWriteForm)}
                    className="bg-[#2a475e] hover:bg-[#3d6588] text-white font-semibold px-4 py-2 rounded transition cursor-pointer flex items-center gap-1.5"
                >
                    <span>✍️</span>
                    <span>{showWriteForm ? 'Cancel Review' : 'Write a Review'}</span>
                </button>
            </div>

            {/* Review Graph / Sentiment Ratio Bar */}
            <div className="bg-[#121c26] border border-[#2a475e]/60 rounded p-4 mb-6">
                <div className="flex items-center justify-between mb-2 text-xs">
                    <span className="text-[#c6d4df] font-semibold">Overall Review Sentiment:</span>
                    <span className="text-[#66c0f4] font-bold">84% Positive</span>
                </div>
                <div className="w-full h-3 bg-[#3d4450] rounded-full overflow-hidden flex">
                    <div style={{ width: '84%' }} className="bg-[#66c0f4] h-full" title="84% Positive" />
                    <div style={{ width: '16%' }} className="bg-[#c24444] h-full" title="16% Negative" />
                </div>
                <div className="flex justify-between text-[11px] text-[#8f98a0] mt-1.5">
                    <span>574,066 Positive</span>
                    <span>109,346 Negative</span>
                </div>
            </div>

            {/* Write a Review Modal / Form */}
            {showWriteForm && (
                <form
                    onSubmit={handleAddReview}
                    className="bg-[#182330] border-2 border-[#1a9fff] rounded p-5 mb-8 space-y-4 shadow-2xl animate-fadeIn"
                >
                    <h3 className="text-white font-bold text-sm uppercase">
                        Review Cyberpunk 2077
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[#8f98a0] mb-1 font-semibold">Your Username</label>
                            <input
                                type="text"
                                placeholder="e.g. V_Silverhand"
                                value={newAuthor}
                                onChange={(e) => setNewAuthor(e.target.value)}
                                className="w-full bg-[#101822] border border-[#2a475e] rounded px-3 py-2 text-white outline-none focus:border-[#66c0f4]"
                            />
                        </div>
                        <div>
                            <label className="block text-[#8f98a0] mb-1 font-semibold">Hours Played</label>
                            <input
                                type="number"
                                step="0.1"
                                value={newHours}
                                onChange={(e) => setNewHours(e.target.value)}
                                className="w-full bg-[#101822] border border-[#2a475e] rounded px-3 py-2 text-white outline-none focus:border-[#66c0f4]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[#8f98a0] mb-1.5 font-semibold">Do you recommend this game?</label>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setNewRecommended(true)}
                                className={`flex items-center gap-2 px-4 py-2 rounded font-bold cursor-pointer transition ${
                                    newRecommended
                                        ? 'bg-[#1a9fff] text-white shadow'
                                        : 'bg-[#212c3d] text-[#8f98a0] hover:text-white'
                                }`}
                            >
                                <span>👍</span>
                                <span>Yes, Recommended</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setNewRecommended(false)}
                                className={`flex items-center gap-2 px-4 py-2 rounded font-bold cursor-pointer transition ${
                                    !newRecommended
                                        ? 'bg-[#c24444] text-white shadow'
                                        : 'bg-[#212c3d] text-[#8f98a0] hover:text-white'
                                }`}
                            >
                                <span>👎</span>
                                <span>No, Not Recommended</span>
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[#8f98a0] mb-1 font-semibold">Your Review</label>
                        <textarea
                            rows={4}
                            required
                            placeholder="Describe what you liked or disliked about this game..."
                            value={newContent}
                            onChange={(e) => setNewContent(e.target.value)}
                            className="w-full bg-[#101822] border border-[#2a475e] rounded p-3 text-white outline-none focus:border-[#66c0f4]"
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setShowWriteForm(false)}
                            className="bg-[#212c3d] hover:bg-[#283b54] text-white px-4 py-2 rounded transition cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:brightness-110 text-white font-bold px-6 py-2 rounded transition cursor-pointer shadow-md"
                        >
                            Post Review
                        </button>
                    </div>
                </form>
            )}

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-[#8f98a0] mr-2">Filter Reviews:</span>
                <button
                    onClick={() => setFilterSentiment('all')}
                    className={`px-3 py-1 rounded transition cursor-pointer font-medium ${
                        filterSentiment === 'all'
                            ? 'bg-[#2a475e] text-white font-bold'
                            : 'bg-[#16202d] text-[#8f98a0] hover:text-white'
                    }`}
                >
                    All ({reviews.length})
                </button>
                <button
                    onClick={() => setFilterSentiment('positive')}
                    className={`px-3 py-1 rounded transition cursor-pointer font-medium ${
                        filterSentiment === 'positive'
                            ? 'bg-[#1a9fff] text-white font-bold'
                            : 'bg-[#16202d] text-[#8f98a0] hover:text-white'
                    }`}
                >
                    Positive 👍 ({reviews.filter(r => r.recommended).length})
                </button>
                <button
                    onClick={() => setFilterSentiment('negative')}
                    className={`px-3 py-1 rounded transition cursor-pointer font-medium ${
                        filterSentiment === 'negative'
                            ? 'bg-[#c24444] text-white font-bold'
                            : 'bg-[#16202d] text-[#8f98a0] hover:text-white'
                    }`}
                >
                    Negative 👎 ({reviews.filter(r => !r.recommended).length})
                </button>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                {filteredReviews.map((rev) => {
                    const myVote = userVotes[rev.id];

                    return (
                        <div
                            key={rev.id}
                            className="bg-[#16202d] border border-[#2a475e]/40 rounded p-4 flex flex-col md:flex-row gap-5"
                        >
                            {/* Author Info Column */}
                            <div className="w-full md:w-48 flex-shrink-0 flex md:flex-col items-center md:items-start gap-3 border-b md:border-b-0 md:border-r border-[#2a475e]/30 pb-3 md:pb-0 md:pr-4">
                                <div className={`w-10 h-10 rounded ${rev.avatarColor} flex items-center justify-center text-white font-bold text-sm shadow`}>
                                    {rev.author.substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm hover:text-[#66c0f4] cursor-pointer">
                                        {rev.author}
                                    </h4>
                                    <p className="text-[11px] text-[#8f98a0]">
                                        {rev.playtimeHours} hrs on record
                                    </p>
                                </div>
                            </div>

                            {/* Content Column */}
                            <div className="flex-1 space-y-3">
                                {/* Verdict & Hours Header */}
                                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#121a24] p-2.5 rounded">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-8 h-8 rounded flex items-center justify-center text-lg ${
                                            rev.recommended ? 'bg-[#1a9fff]/20 text-[#66c0f4]' : 'bg-[#c24444]/20 text-[#c24444]'
                                        }`}>
                                            {rev.recommended ? '👍' : '👎'}
                                        </div>
                                        <div>
                                            <span className="text-white font-bold block text-sm">
                                                {rev.recommended ? 'Recommended' : 'Not Recommended'}
                                            </span>
                                            <span className="text-[11px] text-[#8f98a0]">
                                                {rev.playtimeAtReview} hrs at review time
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-[11px] text-[#556772]">
                                        Posted: {rev.datePosted}
                                    </span>
                                </div>

                                {/* Review Body */}
                                <p className="text-[#acb2b8] leading-relaxed text-sm whitespace-pre-line">
                                    {rev.content}
                                </p>

                                {/* Award Badges */}
                                {rev.awards && rev.awards.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {rev.awards.map((award, i) => (
                                            <span key={i} className="bg-[#1b2838] border border-[#2a475e] text-[#c6d4df] text-[10px] px-2 py-0.5 rounded-full">
                                                {award}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Was this review helpful? */}
                                <div className="border-t border-[#2a475e]/30 pt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#8f98a0]">
                                    <div className="flex items-center gap-2">
                                        <span>Was this review helpful?</span>
                                        <button
                                            onClick={() => handleVote(rev.id, 'yes')}
                                            className={`px-2.5 py-1 rounded transition cursor-pointer ${
                                                myVote === 'yes'
                                                    ? 'bg-[#1a9fff] text-white font-bold'
                                                    : 'bg-[#212c3d] hover:bg-[#283b54] text-[#c6d4df]'
                                            }`}
                                        >
                                            Yes ({rev.helpfulCount})
                                        </button>
                                        <button
                                            onClick={() => handleVote(rev.id, 'no')}
                                            className={`px-2.5 py-1 rounded transition cursor-pointer ${
                                                myVote === 'no'
                                                    ? 'bg-[#c24444] text-white font-bold'
                                                    : 'bg-[#212c3d] hover:bg-[#283b54] text-[#c6d4df]'
                                            }`}
                                        >
                                            No
                                        </button>
                                        <button
                                            onClick={() => handleVote(rev.id, 'funny')}
                                            className={`px-2.5 py-1 rounded transition cursor-pointer ${
                                                myVote === 'funny'
                                                    ? 'bg-[#e5a83b] text-white font-bold'
                                                    : 'bg-[#212c3d] hover:bg-[#283b54] text-[#c6d4df]'
                                            }`}
                                        >
                                            Funny ({rev.funnyCount})
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
