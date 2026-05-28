import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faEye, faDownload, faHeart, faPenToSquare, faCheck, faReply, faUser, faCircleInfo, faThumbtack } from '@fortawesome/free-solid-svg-icons';

const StatisticModal = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;

    const { name, author, status, bookName, type } = data;
    const isApproved = status === "Approved";
    
    // Theme Colors
    let statusColor = "#5675FF"; // Pending
    let statusBgHover = "#eff2ff"; // Pending background soft hover
    
    if (status === "Approved") {
        statusColor = "#4cbd2f"; // Darker green for a minimal clean look
        statusBgHover = "#f2fdf0";
    }
    if (status === "Rejected") {
        statusColor = "#FF7556";
        statusBgHover = "#fff3f0";
    }
    
    // Local State
    const [description, setDescription] = useState(data.description || "No description provided.");
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    
    // Mock Statistics
    const mockStats = {
        views: data.views || Math.floor(Math.random() * 500) + 50,
        downloads: data.downloads || Math.floor(Math.random() * 200) + 10,
        favorites: data.favorites || Math.floor(Math.random() * 100) + 5,
    };

    // Deep Comments State
    const [comments, setComments] = useState([
        { id: 1, text: "Great material! Really helped me understand the concepts.", user: "Alex T", replies: [], pinned: true },
        { id: 2, text: "Are there any practice questions for chapter 3?", user: "Sam R", replies: [
            { id: 3, text: "Yes, check the appendix section.", user: "Tutor Pro", replies: [] }
        ], pinned: false }
    ]);

    const [newComment, setNewComment] = useState("");
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState("");

    const togglePin = (id) => {
        setComments(comments.map(c => c.id === id ? { ...c, pinned: !c.pinned } : c));
    };

    const sortedComments = [...comments].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    const handleAddComment = () => {
        if (!newComment.trim()) return;
        const newEntry = { id: Date.now(), text: newComment, user: "You", replies: [], pinned: false };
        setComments([...comments, newEntry]);
        setNewComment("");
    };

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

    const handleSaveDesc = () => {
        setIsEditingDesc(false);
    };

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-100 flex items-center justify-center p-4 transition-opacity duration-300">
            {/* Modal Container: Minimal Clean Card */}
            <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col relative animate-pop-in shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden">
                
                {/* Header Section */}
                <div className="flex justify-between items-center p-5 sm:p-7 border-b border-gray-100 bg-white shrink-0 relative z-10">
                    <div className="flex items-center gap-4">
                        <div 
                            className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl flex items-center justify-center font-bold text-2xl sm:text-3xl shadow-sm border border-gray-100"
                            style={{ backgroundColor: `${statusColor}10`, color: statusColor }}
                        >
                            {type === "Notes" ? "📒" : "📖"}
                        </div>
                        <div className="flex flex-col gap-1 items-start justify-center">
                            <h2 className={`text-xl sm:text-2xl font-bold text-gray-800 ${type === "Notes" ? "mynerve" : "playwrite"} truncate pr-8 leading-tight tracking-tight`}>
                                {name || bookName || "Unknown Document"}
                            </h2>
                            {/* Minimal Badges */}
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                                <div 
                                    className="px-3 py-1 bg-white rounded-full border text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-sm cursor-default" 
                                    style={{ borderColor: `${statusColor}40`, color: statusColor, backgroundColor: `${statusColor}08` }}
                                >
                                    {status || "Pending"}
                                </div>
                                {author && author.toLowerCase() !== "none" && (
                                    <div className="px-3 py-1 bg-gray-50 rounded-full border border-gray-200 text-gray-600 font-bold story_Script text-xs sm:text-xs shadow-sm cursor-default">
                                        By {author}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* Clean Close Button */}
                    <button 
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 border border-transparent hover:border-gray-200 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 active:scale-95"
                    >
                        <FontAwesomeIcon icon={faXmark} className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                </div>

                {/* Body (Scrollable) */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-8 flex flex-col gap-8 custom-scrollbar bg-slate-50/50">

                    {/* Pending Notice Box (Dashed Error Box) */}
                    {!isApproved && (
                        <div className="bg-[#5675FF]/5 border border-dashed border-[#5675FF]/40 text-[#425ccf] px-5 py-4 rounded-2xl flex items-start sm:items-center gap-4 animate-fade-in shadow-sm">
                            <FontAwesomeIcon icon={faCircleInfo} className="text-xl sm:text-2xl mt-0.5 sm:mt-0" />
                            <p className="font-medium text-sm sm:text-base leading-relaxed">
                                This document is currently <span className="font-bold underline decoration-[#5675FF]/40 underline-offset-4">Pending</span>. You may edit the description during review. Statistics and interactive features will unlock once approved.
                            </p>
                        </div>
                    )}

                    {/* Description Section */}
                    <div className="flex flex-col gap-3 group">
                        <div className="flex justify-between items-center py-1">
                            <h3 className="text-lg sm:text-xl font-bold text-gray-800 font-cabin uppercase tracking-widest text-[#FF7556]">Description</h3>
                            
                            {/* Minimal Action Menu Buttons */}
                            {!isApproved && !isEditingDesc && (
                                <button 
                                    onClick={() => setIsEditingDesc(true)}
                                    className="px-4 py-1.5 bg-white border border-gray-200 hover:border-gray-300 rounded-full shadow-sm hover:shadow transition-all active:scale-95 font-bold text-xs sm:text-sm text-gray-600 flex items-center gap-2"
                                >
                                    <FontAwesomeIcon icon={faPenToSquare} /> EDIT
                                </button>
                            )}
                            {!isApproved && isEditingDesc && (
                                <button 
                                    onClick={handleSaveDesc}
                                    className="px-4 py-1.5 bg-[#75FF56] text-white border border-transparent rounded-full shadow hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95 font-bold text-xs sm:text-sm flex items-center gap-2"
                                >
                                    <FontAwesomeIcon icon={faCheck} /> SAVE
                                </button>
                            )}
                        </div>

                        {/* Description Rendering */}
                        {isEditingDesc ? (
                            <textarea 
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full p-4 sm:p-5 border border-gray-200 rounded-2xl outline-none transition-all duration-300 text-sm sm:text-base text-gray-800 resize-y min-h-[140px] shadow-inner bg-gray-50 focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10 mynerve"
                                placeholder="Write a brilliant description..."
                                autoFocus
                            />
                        ) : (
                            <div className="bg-white p-5 sm:p-6 border border-gray-100 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md">
                                <p className="text-sm sm:text-base text-gray-700 whitespace-pre-wrap leading-relaxed mynerve font-medium">
                                    {description}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Statistics Cards (Minimalist Tile Style) */}
                    {isApproved && (
                        <div className="flex flex-col gap-3 mt-2">
                            <h3 className="text-lg sm:text-xl font-bold text-gray-800 font-cabin uppercase tracking-widest text-[#5675FF]">Statistics</h3>
                            <div className="grid grid-cols-3 gap-3 sm:gap-5 mt-1">
                                <div className="bg-white border border-gray-100 p-5 rounded-3xl flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md group/stat">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-1 group-hover/stat:bg-blue-100 transition-colors duration-300">
                                        <FontAwesomeIcon icon={faEye} className="text-[#5675FF] text-xl" />
                                    </div>
                                    <p className="text-2xl sm:text-3xl font-black text-gray-800 leading-none">{mockStats.views}</p>
                                    <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-bold">Viewed</p>
                                </div>
                                <div className="bg-white border border-gray-100 p-5 rounded-3xl flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md group/stat">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mb-1 group-hover/stat:bg-green-100 transition-colors duration-300">
                                        <FontAwesomeIcon icon={faDownload} className="text-[#4ebd2f] text-xl" />
                                    </div>
                                    <p className="text-2xl sm:text-3xl font-black text-gray-800 leading-none">{mockStats.downloads}</p>
                                    <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-bold">Downloaded</p>
                                </div>
                                <div className="bg-white border border-gray-100 p-5 rounded-3xl flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md group/stat">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mb-1 group-hover/stat:bg-orange-100 transition-colors duration-300">
                                        <FontAwesomeIcon icon={faHeart} className="text-[#FF7556] text-xl group-hover/stat:animate-pulse" />
                                    </div>
                                    <p className="text-2xl sm:text-3xl font-black text-gray-800 leading-none">{mockStats.favorites}</p>
                                    <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-bold">Favorited</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Comments & Reviews Section */}
                    {isApproved && (
                        <div className="flex flex-col gap-4 pt-4 border-t border-gray-100 mt-2">
                            <h3 className="text-lg sm:text-xl font-bold font-cabin uppercase tracking-widest text-amber-500">Reviews & Comments</h3>
                            
                            {/* Input Container */}
                            <div className="flex flex-col sm:flex-row gap-3 bg-white p-3 rounded-3xl border border-gray-100 shadow-sm focus-within:shadow-md focus-within:border-gray-200 transition-all duration-300">
                                <input 
                                    type="text" 
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Add a review..."
                                    className="flex-1 w-full bg-transparent px-5 py-2 outline-none text-sm text-gray-700"
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                                />
                                <button 
                                    onClick={handleAddComment}
                                    disabled={!newComment.trim()}
                                    className="bg-[#FF7556] text-white px-8 py-2.5 rounded-full text-xs font-bold hover:bg-[#e66042] transition-all duration-200 disabled:opacity-40 disabled:hover:bg-[#FF7556] uppercase tracking-wider"
                                >
                                    Post
                                </button>
                            </div>

                            {/* Comment Thread */}
                            <div className="flex flex-col gap-6 mt-4">
                                {comments.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-10 bg-white rounded-3xl border border-gray-100">
                                        <p className="text-4xl mb-3 opacity-50">💬</p>
                                        <p className="text-sm text-gray-500 font-medium">No reviews yet. Be the first to share your thoughts!</p>
                                    </div>
                                ) : (
                                    sortedComments.map((comment) => (
                                        <div key={comment.id} className="flex flex-col gap-3 animate-fade-in group/thread">
                                            {/* Parent Comment */}
                                            <div className="flex items-start gap-4">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${comment.pinned ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white' : 'bg-amber-100 text-[#FF7556]'}`}>
                                                    <FontAwesomeIcon icon={comment.pinned ? faThumbtack : faUser} className="text-sm" />
                                                </div>
                                                <div className={`flex-1 bg-white border rounded-3xl rounded-tl-sm p-5 shadow-sm relative group hover:shadow-md transition-all duration-300 ${comment.pinned ? 'border-amber-200' : 'border-gray-100'}`}>
                                                    {comment.pinned && (
                                                        <div className="absolute top-5 right-5 text-amber-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                                                            <FontAwesomeIcon icon={faThumbtack} /> Pinned
                                                        </div>
                                                    )}
                                                    <div className="flex justify-between items-start mb-2 pr-16">
                                                        <p className="text-sm font-bold text-gray-800">{comment.user}</p>
                                                    </div>
                                                    <p className="text-sm text-gray-600 leading-relaxed font-medium pr-8">{comment.text}</p>
                                                    <div className="mt-3 flex items-center gap-4">
                                                        <button 
                                                            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                                            className="text-[11px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1.5 hover:text-[#5675FF] transition-colors"
                                                        >
                                                            <FontAwesomeIcon icon={faReply} /> Reply
                                                        </button>
                                                        <button
                                                            onClick={() => togglePin(comment.id)}
                                                            className={`text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors ${comment.pinned ? 'text-amber-500 hover:text-amber-600' : 'text-gray-400 hover:text-amber-500'}`}
                                                        >
                                                            <FontAwesomeIcon icon={faThumbtack} /> {comment.pinned ? 'Unpin' : 'Pin'}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Reply Input Box */}
                                            {replyingTo === comment.id && (
                                                <div className="ml-14 flex flex-wrap gap-2 items-center bg-gray-50 p-2 rounded-2xl border border-gray-100 animate-fade-in-up mt-1">
                                                    <input 
                                                        type="text"
                                                        value={replyText}
                                                        onChange={(e) => setReplyText(e.target.value)}
                                                        placeholder="Write a reply..."
                                                        autoFocus
                                                        className="flex-1 px-4 py-2 text-sm outline-none bg-white rounded-xl border border-gray-200"
                                                        onKeyDown={(e) => e.key === 'Enter' && handleAddReply(comment.id)}
                                                    />
                                                    <button 
                                                        onClick={() => handleAddReply(comment.id)}
                                                        className="text-[10px] px-4 py-2 rounded-xl font-bold text-white bg-[#5675FF] hover:bg-[#425ccf] uppercase tracking-wider transition-colors"
                                                    >
                                                        Save
                                                    </button>
                                                    <button 
                                                        onClick={() => { setReplyingTo(null); setReplyText(""); }}
                                                        className="text-[10px] px-4 py-2 rounded-xl font-bold text-gray-500 bg-white hover:bg-gray-100 uppercase tracking-wider transition-colors"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            )}

                                            {/* Replies List */}
                                            {comment.replies.length > 0 && (
                                                <div className="flex flex-col gap-4 ml-8 sm:ml-12 border-l-2 border-gray-100 pl-4 sm:pl-6 mt-1">
                                                    {comment.replies.map(reply => (
                                                        <div key={reply.id} className="flex items-start gap-3 animate-fade-in">
                                                            <div className="w-8 h-8 rounded-full bg-blue-50 text-[#5675FF] flex items-center justify-center shrink-0 mt-0.5">
                                                                <FontAwesomeIcon icon={faUser} className="text-xs" />
                                                            </div>
                                                            <div className="flex-1 bg-white border border-gray-100 rounded-2xl rounded-tl-sm p-4 shadow-sm hover:shadow-md transition-shadow">
                                                                <p className="text-xs font-bold text-gray-800 mb-1">{reply.user}</p>
                                                                <p className="text-sm text-gray-600 leading-relaxed font-medium">{reply.text}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <style>{`
                @keyframes popIn {
                    0% { opacity: 0; transform: scale(0.95) translateY(10px); }
                    100% { opacity: 1; transform: scale(1) translateY(0); }
                }
                @keyframes fadeInUp {
                    0% { opacity: 0; transform: translateY(10px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                }
                .animate-pop-in {
                    animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.3s ease-out forwards;
                }
                .animate-fade-in {
                    animation: fadeIn 0.4s ease-out forwards;
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #cbd5e1;
                }
            `}</style>
        </div>
    );
};

export default StatisticModal;
