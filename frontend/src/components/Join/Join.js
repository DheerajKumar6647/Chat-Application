import React, { useState, useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import {
  MessageSquare,
  Hash,
  User,
  ArrowRight,
  Sun,
  Moon,
  AlertCircle,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const SUGGESTED_ROOMS = ['general', 'design', 'engineering', 'random'];

const Join = () => {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const presetRoom = params.get('room');
    if (presetRoom) {
      setRoom(presetRoom);
    }
    if (location.state && location.state.error) {
      setError(location.state.error);
    }
  }, [location.search, location.state]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedRoom = room.trim();

    if (!trimmedName || !trimmedRoom) {
      setError('Please enter both a display name and a room name.');
      return;
    }

    setError('');
    history.push(
      `/chat?name=${encodeURIComponent(trimmedName)}&room=${encodeURIComponent(
        trimmedRoom
      )}`
    );
  };

  return (
    <div className="min-h-screen w-full bg-app text-main flex flex-col transition-colors duration-200">
      {/* Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <span className="font-semibold text-base tracking-tight text-main">
              PulseChat
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs text-secondary border border-line rounded-full px-2 py-0.5">
              Real-time Rooms
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-line bg-surface text-secondary hover:text-main transition-colors text-sm font-medium"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span className="hidden sm:inline">
            {isDark ? 'Light' : 'Dark'}
          </span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Hero */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bubble-received text-primary text-xs font-semibold tracking-wide">
              <Zap className="w-3.5 h-3.5" />
              <span>Instant Socket.IO Channels</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-main leading-tight">
              Fast, focused rooms for real-time team chat.
            </h1>

            <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-md mx-auto lg:mx-0">
              Pick a display name, join any room, and start messaging with live
              presence indicators—no account setup required.
            </p>

            <div className="hidden lg:flex items-center gap-6 pt-2 text-xs text-secondary">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-online" />
                <span>Live participant presence</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Room-based channels</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            <div className="bg-surface border border-line rounded-2xl shadow-sm p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-main">
                  Join a room
                </h2>
                <p className="text-sm text-secondary mt-1">
                  Enter your name and a room to connect.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-3 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="join-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-secondary mb-1.5"
                  >
                    Display Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="join-name"
                      type="text"
                      placeholder="e.g. alex"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      autoComplete="nickname"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-app text-main placeholder-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-room"
                    className="block text-xs font-semibold uppercase tracking-wider text-secondary mb-1.5"
                  >
                    Room Name
                  </label>
                  <div className="relative">
                    <Hash className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="join-room"
                      type="text"
                      placeholder="e.g. general"
                      value={room}
                      onChange={(e) => {
                        setRoom(e.target.value);
                        if (error) setError('');
                      }}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-app text-main placeholder-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                    />
                  </div>

                  {/* Quick Room Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    <span className="text-xs text-secondary mr-1">Try:</span>
                    {SUGGESTED_ROOMS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setRoom(preset);
                          if (error) setError('');
                        }}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                          room.trim().toLowerCase() === preset
                            ? 'border-primary bg-bubble-received text-primary font-medium'
                            : 'border-line bg-app text-secondary hover:text-main'
                        }`}
                      >
                        #{preset}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  <span>Enter Room</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Join;
