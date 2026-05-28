import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReply, faUser, faThumbtack } from '@fortawesome/free-solid-svg-icons';

const ReviewSection = ({ uploader }) => {
    // For demo purposes, we mock the current logged-in user based on the default data.
    // In a production app, this would come from your Auth/User Context.
    const currentUser = "Username"; 
    const isAdmin = Boolean(uploader && currentUser === uploader);

    // Deep Comments State
    const [comments, setComments] = useState([
        { id: 1, text: "Great material! Really helped me understand the concepts.", user: "Alex T", replies: [], pinned: true },
        {
            id: 2, text: "Are there any practice questions for chapter 3?", user: "Sam R", replies: [
                { id: 3, text: "Yes, check the appendix section.", user: "Tutor Pro", replies: [] }
            ], pinned: false
        }
    ]);

    const [newComment, setNewComment] = useState("");
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState("");

    const handleAddComment = () => {
        if (!newComment.trim()) return;
        const newEntry = { id: Date.now(), text: newComment, user: "You", replies: [], pinned: false };
        setComments([...comments, newEntry]);
        setNewComment("");
    };

    const togglePin = (id) => {
        setComments(comments.map(c => c.id === id ? { ...c, pinned: !c.pinned } : c));
    };

    const sortedComments = [...comments].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    const handleAddReply = (parentId) => {
        if (!replyText.trim()) return;
        const mapped = comments.map(c => {
            if (c.id === parentId) {
                return {
                    ...c,
                    replies: [...c.replies, { id: Date.now(), text: replyText, user: "You", replies: [] }]
                };
            }
            return c;
        });
        setComments(mapped);
        setReplyingTo(null);
        setReplyText("");
    };

    return (
        <div className="flex flex-col gap-4 w-full pb-10">
            <h3 className="gluten text-xl md:text-2xl text-amber-700 border-l-4 border-amber-500 pl-3">
                Reviews & Comments
            </h3>

            {/* Add New Top Comment */}
            <div className="flex flex-col sm:flex-row gap-3 bg-gray-50/50 p-3 rounded-2xl border border-gray-100 shadow-inner">
                <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a glowing review..."
                    className="flex-1 w-full bg-white border border-gray-200 rounded-full px-5 py-2.5 outline-none focus:border-[#FF7556] focus:ring-2 focus:ring-[#FF7556]/20 text-sm transition-all duration-300 shadow-sm"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                />
                <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="bg-[#FF7556] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#e66042] hover:shadow-md transition-all duration-300 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed active:scale-95"
                >
                    Post
                </button>
            </div>

            {/* Comment Thread */}
            <div className="flex flex-col gap-5 mt-4">
                {comments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                        <p className="text-4xl mb-2">💬</p>
                        <p className="text-sm italic font-medium">No reviews yet. Be the very first to comment!</p>
                    </div>
                ) : (
                    sortedComments.map((comment) => (
                        <div key={comment.id} className="flex flex-col gap-2 animate-fade-in">
                            {/* Parent Comment */}
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-full text-white flex items-center justify-center shrink-0 shadow-md ${comment.pinned ? 'bg-gradient-to-br from-amber-500 to-amber-600' : 'bg-gradient-to-br from-[#FF7556] to-amber-500'}`}>
                                    <FontAwesomeIcon icon={comment.pinned ? faThumbtack : faUser} className="text-lg" />
                                </div>
                                <div className={`flex-1 bg-white border rounded-2xl rounded-tl-none p-4 shadow-sm relative group hover:shadow-md transition-all duration-300 ${comment.pinned ? 'border-amber-200' : 'border-gray-100'}`}>
                                    {comment.pinned && (
                                        <div className="absolute top-3 right-4 text-amber-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                                            <FontAwesomeIcon icon={faThumbtack} /> Pinned
                                        </div>
                                    )}
                                    <p className="text-sm font-black text-gray-800 mb-1">{comment.user}</p>
                                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed pr-16">{comment.text}</p>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                            className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-3 flex items-center gap-1.5 hover:text-[#5675FF] transition-colors"
                                        >
                                            <FontAwesomeIcon icon={faReply} /> Reply
                                        </button>
                                        {isAdmin && (
                                            <button
                                                onClick={() => togglePin(comment.id)}
                                                className={`text-[11px] font-bold uppercase tracking-widest mt-3 flex items-center gap-1.5 transition-colors ${comment.pinned ? 'text-amber-500 hover:text-amber-600' : 'text-gray-400 hover:text-amber-500'}`}
                                            >
                                                <FontAwesomeIcon icon={faThumbtack} /> {comment.pinned ? 'Unpin' : 'Pin'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Reply Input Box */}
                            {replyingTo === comment.id && (
                                <div className="ml-16 flex gap-2 items-center bg-gray-50/80 p-1.5 pr-2 rounded-full border border-gray-200 shadow-inner animate-fade-in-up">
                                    <input
                                        type="text"
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        placeholder="Write a snappy reply..."
                                        autoFocus
                                        className="flex-1 px-4 py-2 text-sm outline-none bg-transparent"
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddReply(comment.id)}
                                    />
                                    <button
                                        onClick={() => handleAddReply(comment.id)}
                                        className="text-[11px] px-4 py-2 rounded-full font-bold text-white bg-[#5675FF] hover:bg-[#425ccf] uppercase tracking-wider transition-colors active:scale-95"
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={() => { setReplyingTo(null); setReplyText(""); }}
                                        className="text-[11px] px-4 py-2 rounded-full font-bold text-gray-500 hover:bg-gray-200 uppercase tracking-wider transition-colors active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}

                            {/* Replies List */}
                            {comment.replies.length > 0 && (
                                <div className="flex flex-col gap-4 ml-12 sm:ml-16 border-l-[3px] border-gray-100 pl-4 sm:pl-6 mt-2">
                                    {comment.replies.map(reply => (
                                        <div key={reply.id} className="flex items-start gap-3 animate-fade-in">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5675FF] to-blue-400 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                                                <FontAwesomeIcon icon={faUser} className="text-[12px]" />
                                            </div>
                                            <div className="flex-1 bg-white border border-gray-100 rounded-2xl rounded-tl-none p-3.5 shadow-sm hover:shadow-md transition-shadow">
                                                <p className="text-[12px] font-black text-gray-800 mb-0.5">{reply.user}</p>
                                                <p className="text-sm sm:text-base text-gray-600 leading-snug">{reply.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
            <style>{`
                @keyframes fadeInUp {
                    0% { opacity: 0; transform: translateY(10px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.3s ease-out forwards;
                }
                .animate-fade-in {
                    animation: fadeIn 0.4s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ReviewSection;
