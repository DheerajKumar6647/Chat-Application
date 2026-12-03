import React, { useEffect, useRef } from 'react';
import ReactEmoji from 'react-emoji';
import { MessageSquare, Info, Loader2, Search } from 'lucide-react';
import {
  formatDateLabel,
  formatTime,
  getInitials,
  isAdminSender,
} from '../../utils/formatters';

const MessageArea = ({
  messages,
  currentUser,
  isConnecting,
  searchQuery,
  room,
}) => {
  const bottomRef = useRef(null);
  const normalizedCurrent = currentUser.trim().toLowerCase();
  const normalizedSearch = searchQuery.trim().toLowerCase();

  const visibleMessages = normalizedSearch
    ? messages.filter(
        (m) =>
          m.text.toLowerCase().includes(normalizedSearch) ||
          m.user.toLowerCase().includes(normalizedSearch)
      )
    : messages;

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleMessages.length]);

  if (isConnecting && messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-app">
        <Loader2 className="w-7 h-7 text-primary animate-spin mb-3" />
        <p className="text-sm font-medium text-main">
          Connecting to #{room}...
        </p>
        <p className="text-xs text-secondary mt-1">
          Establishing real-time Socket.IO session
        </p>
      </div>
    );
  }

  if (visibleMessages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-app">
        <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center text-secondary mb-3 shadow-sm">
          {normalizedSearch ? (
            <Search className="w-5 h-5" />
          ) : (
            <MessageSquare className="w-5 h-5" />
          )}
        </div>
        <p className="text-sm font-semibold text-main">
          {normalizedSearch
            ? 'No messages match your search'
            : `No messages in #${room} yet`}
        </p>
        <p className="text-xs text-secondary mt-1 max-w-xs">
          {normalizedSearch
            ? 'Try a different keyword or clear the search filter.'
            : 'Send a message below to start the conversation.'}
        </p>
      </div>
    );
  }

  let lastDateLabel = null;

  return (
    <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-3 bg-app">
      {visibleMessages.map((msg, index) => {
        const dateLabel = formatDateLabel(msg.timestamp);
        const showDateSeparator = dateLabel !== lastDateLabel;
        lastDateLabel = dateLabel;

        const isAdmin = isAdminSender(msg.user);
        const isSent =
          !isAdmin && msg.user.trim().toLowerCase() === normalizedCurrent;

        return (
          <React.Fragment key={msg.id || index}>
            {showDateSeparator && (
              <div className="flex items-center justify-center my-3">
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-surface border border-line text-secondary shadow-sm">
                  {dateLabel}
                </span>
              </div>
            )}

            {isAdmin ? (
              <div className="flex items-center justify-center my-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line text-xs text-secondary max-w-[90%] text-center">
                  <Info className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="truncate">{msg.text}</span>
                  <span className="text-[10px] opacity-75 flex-shrink-0">
                    {formatTime(msg.timestamp)}
                  </span>
                </div>
              </div>
            ) : isSent ? (
              <div className="flex justify-end items-end gap-2">
                <div className="flex flex-col items-end max-w-[80%] sm:max-w-[68%]">
                  <div className="bg-bubble-sent text-white px-4 py-2.5 rounded-2xl rounded-br-sm shadow-sm text-sm leading-relaxed break-words">
                    {ReactEmoji.emojify(msg.text)}
                  </div>
                  <span className="text-[11px] text-secondary mt-1 px-1">
                    You &middot; {formatTime(msg.timestamp)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex justify-start items-end gap-2.5">
                <div
                  className="w-7 h-7 rounded-full bg-bubble-received text-primary text-[11px] font-semibold flex items-center justify-center flex-shrink-0 mb-5"
                  aria-hidden="true"
                >
                  {getInitials(msg.user)}
                </div>
                <div className="flex flex-col items-start max-w-[78%] sm:max-w-[68%]">
                  <span className="text-[11px] font-medium text-secondary mb-1 px-1">
                    {msg.user}
                  </span>
                  <div className="bg-bubble-received text-main px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm leading-relaxed break-words">
                    {ReactEmoji.emojify(msg.text)}
                  </div>
                  <span className="text-[11px] text-secondary mt-1 px-1">
                    {formatTime(msg.timestamp)}
                  </span>
                </div>
              </div>
            )}
          </React.Fragment>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageArea;
