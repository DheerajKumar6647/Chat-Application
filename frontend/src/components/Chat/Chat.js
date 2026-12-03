import React, { useState, useEffect, useRef, useCallback } from 'react';
import queryString from 'query-string';
import io from 'socket.io-client';
import { useHistory } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

import Sidebar from '../Sidebar/Sidebar';
import ChatHeader from '../ChatHeader/ChatHeader';
import MessageArea from '../MessageArea/MessageArea';
import MessageInput from '../MessageInput/MessageInput';
import UserPanel from '../UserPanel/UserPanel';

const ENDPOINT = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Chat = ({ location }) => {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [recentRooms, setRecentRooms] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [connectionError, setConnectionError] = useState('');

  // UI state
  const [showUserPanel, setShowUserPanel] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : true
  );
  const [mobileView, setMobileView] = useState('chat'); // 'chat' | 'sidebar'
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const socketRef = useRef(null);
  const history = useHistory();

  useEffect(() => {
    const { name: queryName, room: queryRoom } = queryString.parse(
      location.search
    );

    if (!queryName || !queryRoom) {
      history.replace('/');
      return;
    }

    const cleanName = String(queryName).trim();
    const cleanRoom = String(queryRoom).trim();

    setName(cleanName);
    setRoom(cleanRoom);
    setMessages([]);
    setUsers([]);
    setIsConnecting(true);
    setConnectionError('');
    setMobileView('chat');

    setRecentRooms((prev) => {
      const exists = prev.some(
        (r) => r.room.toLowerCase() === cleanRoom.toLowerCase()
      );
      if (exists) {
        return prev.map((r) =>
          r.room.toLowerCase() === cleanRoom.toLowerCase()
            ? { ...r, unread: 0 }
            : r
        );
      }
      return [{ room: cleanRoom, lastMessage: '', unread: 0 }, ...prev];
    });

    const socket = io(ENDPOINT);
    socketRef.current = socket;

    const handleConnect = () => {
      setIsConnected(true);
      setConnectionError('');
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleConnectError = () => {
      setIsConnecting(false);
      setIsConnected(false);
      setConnectionError(
        'Unable to reach the chat server. Make sure the backend is running on port 5000.'
      );
    };

    const handleMessage = (incoming) => {
      const enriched = {
        ...incoming,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, enriched]);
      setRecentRooms((prev) =>
        prev.map((r) =>
          r.room.toLowerCase() === cleanRoom.toLowerCase()
            ? { ...r, lastMessage: incoming.text, unread: 0 }
            : r
        )
      );
    };

    const handleRoomData = ({ users: roomUsers }) => {
      setUsers(roomUsers || []);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('message', handleMessage);
    socket.on('roomData', handleRoomData);

    socket.emit('join', { name: cleanName, room: cleanRoom }, (error) => {
      setIsConnecting(false);
      if (error) {
        socket.disconnect();
        history.replace('/', { error });
      } else {
        setIsConnected(true);
      }
    });

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('message', handleMessage);
      socket.off('roomData', handleRoomData);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [location.search, history]);

  const sendMessage = useCallback(
    (event) => {
      event.preventDefault();
      const trimmed = message.trim();
      if (!trimmed || !socketRef.current || !isConnected) return;

      socketRef.current.emit('sendMessage', trimmed, () => {
        setMessage('');
      });
    },
    [message, isConnected]
  );

  const handleSelectRoom = useCallback(
    (targetRoom) => {
      const trimmed = targetRoom.trim();
      if (!trimmed) return;
      if (trimmed.toLowerCase() === room.toLowerCase()) {
        setMobileView('chat');
        return;
      }
      history.push(
        `/chat?name=${encodeURIComponent(name)}&room=${encodeURIComponent(
          trimmed
        )}`
      );
    },
    [name, room, history]
  );

  const handleLeave = useCallback(() => {
    history.push('/');
  }, [history]);

  return (
    <div className="h-[100dvh] w-full bg-app text-main flex overflow-hidden">
      {/* Sidebar: Always visible on md+, full-screen on mobile when mobileView === 'sidebar' */}
      <div
        className={`${
          mobileView === 'sidebar' ? 'flex w-full' : 'hidden'
        } md:flex md:w-[300px] flex-shrink-0 h-full`}
      >
        <Sidebar
          currentUser={name}
          currentRoom={room}
          recentRooms={recentRooms}
          isConnected={isConnected}
          onSelectRoom={handleSelectRoom}
          onLeave={handleLeave}
          onCloseMobile={() => setMobileView('chat')}
        />
      </div>

      {/* Main Conversation Area */}
      <main
        className={`${
          mobileView === 'chat' ? 'flex' : 'hidden'
        } md:flex flex-1 min-w-0 flex-col h-full bg-app`}
      >
        <ChatHeader
          room={room}
          userCount={users.length}
          isConnected={isConnected}
          showSearch={showSearch}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onToggleSearch={() => setShowSearch((prev) => !prev)}
          showUserPanel={showUserPanel}
          onToggleUserPanel={() => setShowUserPanel((prev) => !prev)}
          onOpenMobileSidebar={() => setMobileView('sidebar')}
        />

        {connectionError && (
          <div
            role="alert"
            className="mx-3 sm:mx-6 mt-3 flex items-center gap-2 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs sm:text-sm text-red-700 dark:text-red-300"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{connectionError}</span>
          </div>
        )}

        <MessageArea
          messages={messages}
          currentUser={name}
          isConnecting={isConnecting}
          searchQuery={searchQuery}
          room={room}
        />

        <MessageInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          disabled={!isConnected}
        />
      </main>

      {/* Desktop Right User Panel */}
      {showUserPanel && (
        <div className="hidden lg:flex h-full flex-shrink-0">
          <UserPanel
            room={room}
            users={users}
            currentUser={name}
            onClose={() => setShowUserPanel(false)}
          />
        </div>
      )}

      {/* Mobile / Tablet Slide-over User Panel */}
      {showUserPanel && (
        <div className="lg:hidden fixed inset-0 z-40 flex justify-end">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setShowUserPanel(false)}
            aria-hidden="true"
          />
          <div className="relative z-50 w-72 max-w-[85vw] h-full shadow-xl">
            <UserPanel
              room={room}
              users={users}
              currentUser={name}
              onClose={() => setShowUserPanel(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
