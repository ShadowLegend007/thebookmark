import React, { useState, useMemo } from "react";
import { notification } from '../assets/assets';
import '../css/book.css'

const Notification = () => {
  const [expandedGroup, setExpandedGroup] = useState(null);

  // Group notifications
  const recentGroups = useMemo(() => {
    if (!notification) return [];
    
    const groupMap = new Map();
    const orderedGroups = [];

    // Grouping while preserving order of newest
    notification.forEach(item => {
        const groupName = item.group || 'default';
        if (!groupMap.has(groupName)) {
            const newGroup = { groupName, items: [] };
            groupMap.set(groupName, newGroup);
            orderedGroups.push(newGroup);
        }
        groupMap.get(groupName).items.push(item);
    });

    // "first of all only show top and recent 5 notification"
    // Limit to 5 stacks, and within each stack, 5 items max
    return orderedGroups.slice(0, 5).map(g => ({
        ...g,
        items: g.items.slice(0, 5)
    }));
  }, []);

  const groupColors = {
    upload: 'bg-blue-50/90 border-blue-200/60 shadow-blue-100',
    comment: 'bg-emerald-50/90 border-emerald-200/60 shadow-emerald-100',
    account: 'bg-amber-50/90 border-amber-200/60 shadow-amber-100',
    system: 'bg-purple-50/90 border-purple-200/60 shadow-purple-100',
    default: 'bg-rose-50/90 border-rose-200/60 shadow-rose-100'
  };

  const groupIcons = {
    upload: '📤',
    comment: '💬',
    account: '👤',
    system: '⚙️',
    default: '📌'
  };

  return (
    <div className="w-64 sm:w-80 bg-white/60 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/80 p-4 pb-6 flex flex-col z-50">
      <div className="flex justify-between items-center border-b border-gray-200/50 pb-2 mb-4 shrink-0">
        <h3 className="font-bold text-gray-800 text-sm drop-shadow-sm cabin">Notifications 
            <span className="text-gray-400 font-normal ml-1">({notification?.length || 0})</span>
        </h3>
        {expandedGroup && (
            <button 
                onClick={(e) => { e.stopPropagation(); setExpandedGroup(null); }}
                className="text-[10px] uppercase tracking-wider font-bold text-[#FF7556] bg-[#FF7556]/10 px-3 py-1.5 rounded-full hover:bg-[#FF7556]/20 transition-colors"
            >
                Clear Focus
            </button>
        )}
      </div>
      
      <div className="relative w-full flex flex-col example pb-2 max-h-[28rem] overflow-y-auto pr-1 gap-5">
        {recentGroups.length > 0 ? (
          recentGroups.map((g) => {
             const isGroupExpanded = expandedGroup === g.groupName;
             // If another group is expanded, hide the non-expanded ones
             if (expandedGroup && expandedGroup !== g.groupName) return null; 

             const colorClass = groupColors[g.groupName] || groupColors.default;
             const icon = groupIcons[g.groupName] || groupIcons.default;
             
             return (
                 <div key={g.groupName} className="flex flex-col w-full relative">
                    {/* Header for the group when expanded */}
                    {isGroupExpanded && (
                        <div className="flex items-center gap-2 mb-3 px-1 animate-fade-in">
                            <span className="text-lg">{icon}</span>
                            <span className="font-bold text-gray-700 text-xs uppercase tracking-widest">{g.groupName}</span>
                        </div>
                    )}
                    
                    {g.items.map((item, index) => {
                        const isTopLevel = index === 0;
                        
                        // Collapsed state logic
                        const collapsedScale = 1 - (index * 0.05); 
                        const collapsedTranslateY = index * 10; 
                        const collapsedMarginTop = isTopLevel ? 0 : -75; // overlap
                        const collapsedOpacity = index > 3 ? 0 : 1 - (index * 0.15); 
                        
                        // Expanded state logic
                        const expandedScale = 1;
                        const expandedTranslateY = 0;
                        const expandedMarginTop = isTopLevel ? 0 : 12; // gap
                        const expandedOpacity = 1;
                        
                        const scale = isGroupExpanded ? expandedScale : collapsedScale;
                        const translateY = isGroupExpanded ? expandedTranslateY : collapsedTranslateY;
                        const marginTop = isGroupExpanded ? expandedMarginTop : collapsedMarginTop;
                        const opacity = isGroupExpanded ? expandedOpacity : collapsedOpacity;
                        const zIndex = 50 - index;
                        
                        return (
                            <div 
                              key={item.id} 
                              onClick={(e) => {
                                  e.stopPropagation();
                                  if (!isGroupExpanded) {
                                      setExpandedGroup(g.groupName);
                                  }
                              }}
                              className={`flex flex-col p-3 rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] border shadow-sm overflow-hidden ${colorClass} ${!isGroupExpanded ? 'cursor-pointer hover:brightness-95' : ''} ${!isGroupExpanded && !isTopLevel ? 'pointer-events-none' : ''}`}
                              style={{
                                  transform: `translateY(${translateY}px) scale(${scale})`,
                                  marginTop: `${marginTop}px`,
                                  opacity: opacity,
                                  zIndex: zIndex,
                                  position: 'relative',
                                  filter: !isGroupExpanded && !isTopLevel ? 'brightness(0.95)' : 'none'
                              }}
                            >
                                {/* Small Group Indicator when collapsed */}
                                {!isGroupExpanded && isTopLevel && g.items.length > 1 && (
                                    <div className="absolute top-0 right-0 bg-white/50 backdrop-blur-sm rounded-bl-xl text-[10px] px-2 py-0.5 font-bold text-gray-600 border-b border-l border-white/40">
                                        {icon} {g.items.length} New
                                    </div>
                                )}
                                
                                <div className="flex justify-between items-start gap-2 mb-1 mt-1">
                                    <p className="font-bold text-gray-800 text-sm mynerve truncate pr-2">
                                        {!isGroupExpanded && isTopLevel && g.items.length > 1 ? `${g.groupName.toUpperCase()} UPDATE` : item.title}
                                    </p>
                                    <div className="flex flex-col items-end shrink-0 leading-none gap-0.5">
                                        <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">{item.time}</p>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                                    {!isGroupExpanded && isTopLevel && g.items.length > 1 ? `You have ${g.items.length} new notifications in this group. Tap to view.` : item.desi}
                                </p>
                            </div>
                        )
                    })}
                 </div>
             )
          })
        ) : (
          <div className="flex items-center justify-center text-gray-500 font-medium text-sm italic py-4">
            No new notifications
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(0,0,0,0.1);
            border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(0,0,0,0.2);
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  )
}

export default Notification;
