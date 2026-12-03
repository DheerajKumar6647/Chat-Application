import React from 'react';
import {
  ArrowLeft,
  Hash,
  Search,
  Users,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ChatHeader = ({
  room,
  userCount,
  isConnected,
  showSearch,
  searchQuery,
  onSearchChange,
  onToggleSearch,
  showUserPanel,
  onToggleUserPanel,
  onOpenMobileSidebar,
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="bg-surface border-b border-line flex-shrink-0">
      <div className="h-16 px-3 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open rooms sidebar"
            className="md:hidden p-2 -ml-1 rounded-lg text-secondary hover:text-main hover:bg-app transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="w-9 h-9 rounded-xl bg-bubble-received text-primary flex items-center justify-center flex-shrink-0">
            <Hash className="w-4 h-4" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-semibold text-main truncate">
                {room}
              </h2>
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  isConnected ? 'bg-online' : 'bg-secondary'
                }`}
                title={isConnected ? 'Connected' : 'Connecting'}
              />
            </div>
            <p className="text-xs text-secondary truncate">
              {userCount} {userCount === 1 ? 'member' : 'members'} active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={onToggleSearch}
            aria-label="Search messages in room"
            title="Search messages"
            className={`p-2 rounded-lg transition-colors ${
              showSearch
                ? 'bg-bubble-received text-primary'
                : 'text-secondary hover:text-main hover:bg-app'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleUserPanel}
            aria-label="Toggle active users panel"
            title="Room members"
            className={`p-2 rounded-lg transition-colors inline-flex items-center gap-1.5 ${
              showUserPanel
                ? 'bg-bubble-received text-primary'
                : 'text-secondary hover:text-main hover:bg-app'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-xs font-semibold hidden sm:inline">
              {userCount}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title="Appearance"
            className="md:hidden p-2 rounded-lg text-secondary hover:text-main hover:bg-app transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="px-3 sm:px-5 pb-3 pt-1 border-t border-line/60 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter messages in this room..."
              autoFocus
              className="w-full pl-8 pr-3 py-1.5 text-sm rounded-lg bg-app border border-line text-main placeholder-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onToggleSearch();
            }}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-secondary hover:text-main hover:bg-app"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};

export default ChatHeader;
