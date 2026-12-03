import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile, Paperclip } from 'lucide-react';

const EMOJI_LIST = [
  '😀', '😂', '😍', '🥳', '😎', '🤔',
  '👍', '🙌', '👏', '🔥', '❤️', '✨',
  '🎉', '🚀', '💯', '👀', '🙏', '☕',
];

const MessageInput = ({ message, setMessage, sendMessage, disabled }) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const pickerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleEmojiSelect = (emoji) => {
    setMessage((prev) => `${prev}${emoji}`);
    setShowEmojiPicker(false);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="bg-surface border-t border-line px-3 sm:px-5 py-3 flex-shrink-0 relative">
      {showEmojiPicker && (
        <div
          ref={pickerRef}
          className="absolute bottom-full left-3 sm:left-5 mb-2 p-2.5 rounded-2xl bg-surface border border-line shadow-lg z-20 w-64"
          role="dialog"
          aria-label="Emoji picker"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary px-1 mb-1.5">
            Quick Emojis
          </p>
          <div className="grid grid-cols-6 gap-1">
            {EMOJI_LIST.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => handleEmojiSelect(emoji)}
                className="h-9 rounded-lg hover:bg-app flex items-center justify-center text-lg transition-colors"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={sendMessage}
        className="flex items-center gap-2 bg-app border border-line rounded-2xl px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-shadow"
      >
        <button
          type="button"
          onClick={() => setShowEmojiPicker((prev) => !prev)}
          aria-label="Toggle emoji picker"
          title="Add emoji"
          className={`p-2 rounded-xl transition-colors flex-shrink-0 ${
            showEmojiPicker
              ? 'bg-bubble-received text-primary'
              : 'text-secondary hover:text-main hover:bg-surface'
          }`}
        >
          <Smile className="w-5 h-5" />
        </button>

        <button
          type="button"
          disabled
          title="File attachments are not supported by the current server"
          aria-label="Attachments not supported"
          className="hidden sm:inline-flex p-2 rounded-xl text-secondary/40 cursor-not-allowed flex-shrink-0"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={disabled ? 'Connecting to room...' : 'Write a message...'}
          disabled={disabled}
          aria-label="Message input"
          className="flex-1 min-w-0 bg-transparent text-sm text-main placeholder-secondary py-2 px-1 focus:outline-none disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={disabled || !message.trim()}
          aria-label="Send message"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-45 disabled:hover:bg-primary text-white text-sm font-semibold transition-colors flex-shrink-0"
        >
          <span className="hidden sm:inline">Send</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
