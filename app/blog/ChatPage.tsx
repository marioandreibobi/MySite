'use client';

import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import Link from 'next/link';

interface Message {
  id: number;
  sender: 'user' | 'other';
  text: string;
  timestamp: string;
  read: boolean;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState<Record<number, Message[]>>({});
  const [messageInput, setMessageInput] = useState('');
  const [typingUser, setTypingUser] = useState<string | null>(null);

  // Mock conversations data
  const allConversations: Conversation[] = [
    {
      id: 1,
      name: 'Jane Developer',
      avatar: '👩‍💻',
      lastMessage: 'That sounds great! Let\'s work on it together',
      timestamp: '2h ago',
      unread: 3,
      online: true,
    },
    {
      id: 2,
      name: 'Mike Johnson',
      avatar: '👨‍🔬',
      lastMessage: 'Did you see the new React features?',
      timestamp: '4h ago',
      unread: 0,
      online: true,
    },
    {
      id: 3,
      name: 'Sarah Williams',
      avatar: '👩‍🎨',
      lastMessage: 'Love the design! Can we tweak the colors?',
      timestamp: '1d ago',
      unread: 1,
      online: false,
    },
    {
      id: 4,
      name: 'David Lee',
      avatar: '👨‍💼',
      lastMessage: 'Thanks for the feedback on my code review',
      timestamp: '2d ago',
      unread: 0,
      online: false,
    },
  ];

  // Mock messages for each conversation
  const mockMessages: Record<number, Message[]> = {
    1: [
      { id: 1, sender: 'other', text: 'Hey Costi! How are you?', timestamp: '10:30 AM', read: true },
      { id: 2, sender: 'user', text: 'Hi Jane! Doing great, thanks for asking!', timestamp: '10:32 AM', read: true },
      { id: 3, sender: 'other', text: 'I was thinking about that project we discussed', timestamp: '10:35 AM', read: true },
      { id: 4, sender: 'user', text: 'Oh yes! The Next.js one?', timestamp: '10:36 AM', read: true },
      { id: 5, sender: 'other', text: 'That sounds great! Let\'s work on it together', timestamp: '10:38 AM', read: true },
    ],
    2: [
      { id: 1, sender: 'other', text: 'Have you tried the new useCallback hook?', timestamp: '2:15 PM', read: true },
      { id: 2, sender: 'user', text: 'Not yet, is it useful?', timestamp: '2:20 PM', read: true },
      { id: 3, sender: 'other', text: 'Did you see the new React features?', timestamp: '2:25 PM', read: false },
    ],
  };

  const filteredConversations = allConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversation = allConversations.find(c => c.id === selectedConversation);
  const currentMessages: Message[] = selectedConversation ? (messages[selectedConversation] || mockMessages[selectedConversation] || []) : [];

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedConversation) {
      const newMessage: Message = {
        id: currentMessages.length + 1,
        sender: 'user',
        text: messageInput,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: true,
      };

      setMessages({
        ...messages,
        [selectedConversation]: [...(messages[selectedConversation] || mockMessages[selectedConversation] || []), newMessage],
      });

      setMessageInput('');

      // Simulate typing indicator
      setTypingUser(currentConversation?.name || null);
      setTimeout(() => setTypingUser(null), 1500);

      // Simulate reply
      setTimeout(() => {
        const reply: Message = {
          id: (messages[selectedConversation!] || mockMessages[selectedConversation!] || []).length + 2,
          sender: 'other',
          text: 'That\'s awesome! I completely agree.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: true,
        };
        setMessages(prev => ({
          ...prev,
          [selectedConversation]: [...(prev[selectedConversation] || mockMessages[selectedConversation] || []), reply],
        }));
      }, 2000);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-black text-white">
      {/* LEFT SIDEBAR - Navigation */}
      <aside className="hidden md:flex md:w-64 flex-col border-r border-gray-700 bg-black p-4 overflow-y-auto">
        <div className="mb-8 pb-4 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-orange-500">MyBlog</h1>
          <p className="text-xs text-gray-400 mt-1">Your thoughts matter</p>
        </div>

        <nav className="flex-1 space-y-3">
          <Link href="/" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">🏠</span>
            <span>Home</span>
          </Link>
          <Link href="/blog/chat" className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-900 transition text-orange-500 font-semibold border-l-2 border-orange-500">
            <span className="text-lg">💬</span>
            <span>Chat</span>
          </Link>
          <Link href="/blog/profile" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">👤</span>
            <span>Profile</span>
          </Link>
        </nav>

        <button className="w-full py-3 px-4 bg-orange-500 text-black font-bold rounded-lg hover:bg-orange-600 transition">
          ✍️ Create Post
        </button>
      </aside>

      {/* CHAT CONTAINER */}
      <div className="flex-1 flex overflow-hidden">
        {/* CONVERSATIONS LIST */}
        <div className={`${selectedConversation ? 'hidden md:flex' : 'flex'} md:flex w-full md:w-80 flex-col border-r border-gray-700 bg-gray-950`}>
          {/* Header */}
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-2xl font-bold mb-4">Messages</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition"
              />
              <span className="absolute right-3 top-2.5 text-gray-500">🔍</span>
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>No conversations found</p>
              </div>
            ) : (
              filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full p-4 border-b border-gray-700 text-left hover:bg-gray-900 transition ${
                    selectedConversation === conv.id ? 'bg-gray-900 border-l-2 border-orange-500' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-xl flex-shrink-0">
                        {conv.avatar}
                      </div>
                      {conv.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-semibold text-white truncate">{conv.name}</h3>
                        {conv.unread > 0 && (
                          <span className="bg-orange-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ml-2 flex-shrink-0">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm truncate">{conv.lastMessage}</p>
                      <p className="text-gray-500 text-xs mt-1">{conv.timestamp}</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Start New Conversation Button */}
          <div className="p-4 border-t border-gray-700">
            <button className="w-full bg-orange-500 hover:bg-orange-600 py-2 rounded-lg font-semibold transition">
              ➕ Start New Chat
            </button>
          </div>
        </div>

        {/* CHAT WINDOW */}
        {selectedConversation ? (
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-700 flex items-center justify-between bg-gray-950">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedConversation(null)}
                  className="md:hidden text-gray-400 hover:text-white"
                >
                  ←
                </button>
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-xl">
                    {currentConversation?.avatar}
                  </div>
                  {currentConversation?.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-white">{currentConversation?.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {currentConversation?.online ? 'Active now' : 'Offline'}
                  </p>
                </div>
              </div>

              <button className="text-gray-400 hover:text-white text-2xl">⋮</button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentMessages.map((message: Message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-orange-500 text-black'
                        : 'bg-gray-900 text-white border border-gray-700'
                    }`}
                  >
                    <p className="break-words">{message.text}</p>
                    <div className={`flex items-center gap-1 text-xs mt-1 ${
                      message.sender === 'user' ? 'text-black opacity-70' : 'text-gray-400'
                    }`}>
                      <span>{message.timestamp}</span>
                      {message.sender === 'user' && (
                        <span>
                          {message.read ? '✓✓' : '✓'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {typingUser && (
                <div className="flex justify-start">
                  <div className="bg-gray-900 text-gray-400 px-4 py-2 rounded-lg text-sm">
                    {typingUser} is typing...
                  </div>
                </div>
              )}

              {/* Auto-scroll anchor */}
              <div id="messages-end" />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-700 bg-gray-950">
              <div className="flex gap-3">
                <button className="text-gray-400 hover:text-orange-500 text-2xl transition">
                  😊
                </button>

                <div className="flex-1 flex items-center bg-gray-900 rounded-full border border-gray-700 focus-within:border-orange-500 transition">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent px-4 py-2 text-white placeholder-gray-500 focus:outline-none"
                  />
                  <button className="text-gray-400 hover:text-orange-500 px-3 transition">
                    📎
                  </button>
                </div>

                <button
                  onClick={handleSendMessage}
                  className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-6 py-2 rounded-full transition disabled:opacity-50"
                  disabled={!messageInput.trim()}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="text-6xl mb-4">💬</div>
            <h2 className="text-2xl font-bold mb-2">Select a conversation</h2>
            <p className="text-gray-400 mb-6">Choose a conversation from the list to start chatting</p>
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-lg font-semibold transition">
              ➕ Start New Chat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
