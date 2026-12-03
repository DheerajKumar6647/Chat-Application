import React, { useState } from 'react';
import {
  MessageSquare,
  Search,
  Hash,
  Plus,
  Sun,
  Moon,
  LogOut,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getInitials } from '../../utils/formatters';

const Sidebar = ({
  currentUser,
  currentRoom,
  recentRooms,
  isConnected,
  onSelectRoom,
  onLeave,
  onCloseMobile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [newRoomName, setNewRoomName] = useState('');
  const [showNewRoomForm, setShowNewRoomForm] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRooms = recentRooms.filter((item) =>
    item.room.toLowerCase().includes(normalizedQuery)
  );

  const handleJoinNewRoom = (e) => {
    e.preventDefault();
    const trimmed = newRoomName.trim();
    if (!trimmed) return;
    setNewRoomName('');
    setShowNewRoomForm(false);
    onSelectRoom(trimmed);
  };

  return (
    <aside className="w-full md:w-[300px] flex-shrink-0 h-full bg-sidebar border-r border-line flex flex-col select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 border-b border-line flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-bold text-main tracking-tight truncate">
              PulseChat
            </h1>
            <p className="text-[11px] text-secondary truncate">
              {isConnected ? 'Connected' : 'Connecting...'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg text-secondary hover:text-main hover:bg-app transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Back to conversation"
              className="md:hidden p-2 rounded-lg text-secondary hover:text-main hover:bg-app transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Search & New Room */}
      <div className="p-3 space-y-2.5 border-b border-line flex-shrink-0">
        <div className="relative">
          <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rooms..."
            aria-label="Search conversations"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-app border border-line text-main placeholder-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {showNewRoomForm ? (
          <form onSubmit={handleJoinNewRoom} className="flex items-center gap-1.5">
            <input
              type="text"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="Room name..."
              autoFocus
              className="flex-1 min-w-0 px-3 py-1.5 text-sm rounded-lg bg-app border border-line text-main placeholder-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-primary hover:bg-primary-hover text-white transition-colors"
            >
              Join
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewRoomForm(false);
                setNewRoomName('');
              }}
              aria-label="Cancel"
              className="p-1.5 rounded-lg text-secondary hover:text-main hover:bg-app"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setShowNewRoomForm(true)}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-dashed border-line text-xs font-semibold text-secondary hover:text-primary hover:border-primary transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Switch or Join Room</span>
          </button>
        )}
      </div>

      {/* Recent Chats List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-secondary">
          Recent Rooms ({filteredRooms.length})
        </div>

        {filteredRooms.length === 0 ? (
          <div className="px-3 py-8 text-center text-xs text-secondary">
            No matching rooms found.
          </div>
        ) : (
          filteredRooms.map((item) => {
            const isActive =
              item.room.toLowerCase() === currentRoom.toLowerCase();
            return (
              <button
                key={item.room}
                type="button"
                onClick={() => onSelectRoom(item.room)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  isActive
                    ? 'bg-bubble-received text-main'
                    : 'hover:bg-app text-main'
                }`}
              >
                <div
                  className={`relative w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'bg-app border border-line text-secondary'
                  }`}
                >
                  <Hash className="w-4 h-4" />
                  {isActive && isConnected && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-online border-2 border-sidebar" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm truncate ${
                        isActive ? 'font-semibold text-primary' : 'font-medium'
                      }`}
                    >
                      {item.room}
                    </span>
                    {item.unread > 0 && !isActive && (
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-white text-[11px] font-semibold">
                        {item.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-secondary truncate mt-0.5">
                    {item.lastMessage ||
                      (isActive ? 'Active conversation' : 'Click to rejoin')}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Current User Profile Footer */}
      <div className="p-3 border-t border-line bg-sidebar flex items-center justify-between gap-2 flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 rounded-full bg-primary text-white text-xs font-semibold flex items-center justify-center flex-shrink-0">
            {getInitials(currentUser)}
            <span
              className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-sidebar ${
                isConnected ? 'bg-online' : 'bg-secondary'
              }`}
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-main truncate">
              {currentUser}
            </p>
            <p className="text-[11px] text-secondary truncate">
              {isConnected ? 'Online' : 'Offline'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLeave}
          title="Leave chat"
          aria-label="Leave chat"
          className="p-2 rounded-lg text-secondary hover:text-red-500 hover:bg-app transition-colors flex-shrink-0"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
