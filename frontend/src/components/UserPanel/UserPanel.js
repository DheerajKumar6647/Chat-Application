import React from 'react';
import { Users, X, Hash, Plus } from 'lucide-react';
import { getInitials } from '../../utils/formatters';

const UserPanel = ({ room, users, currentUser, onClose }) => {
  const normalizedCurrent = currentUser.trim().toLowerCase();

  return (
    <aside className="w-full lg:w-[272px] flex-shrink-0 h-full bg-sidebar border-l border-line flex flex-col">
      <div className="h-16 px-4 border-b border-line flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-main">
            People ({users.length})
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close user panel"
          className="p-1.5 rounded-lg text-secondary hover:text-main hover:bg-app transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 border-b border-line bg-app/40 flex-shrink-0">
        <div className="flex items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider">
          <Hash className="w-3.5 h-3.5 text-primary" />
          <span>{room}</span>
        </div>
        <p className="text-xs text-secondary mt-1.5 leading-relaxed">
          Active participants currently connected to this room.
        </p>
        <button
          type="button"
          onClick={() =>
            window.open(
              `/?room=${encodeURIComponent(room)}`,
              '_blank',
              'noopener,noreferrer'
            )
          }
          className="mt-3 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-line bg-surface hover:border-primary hover:text-primary text-xs font-semibold text-main transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Person (New Tab)</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {users.length === 0 ? (
          <div className="py-8 text-center text-xs text-secondary">
            No active users in this room yet.
          </div>
        ) : (
          users.map(({ id, name }) => {
            const isYou = name.trim().toLowerCase() === normalizedCurrent;
            return (
              <div
                key={id || name}
                className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-app transition-colors"
              >
                <div className="relative w-8 h-8 rounded-full bg-bubble-received text-primary text-xs font-semibold flex items-center justify-center flex-shrink-0">
                  {getInitials(name)}
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-online border-2 border-sidebar" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-main truncate">
                      {name}
                    </span>
                    {isYou && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-bubble-received text-primary">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-online font-medium">Online</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default UserPanel;
