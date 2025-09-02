'use client'
import React, { useState } from 'react';
// Tipe data untuk kontak dan pesan
interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: string;
}

interface Message {
  id: string;
  sender: 'self' | 'other';
  text: string;
  timestamp: string;
}

interface Chat {
  id: string;
  type: 'personal' | 'group' | 'broadcast';
  name: string;
  messages: Message[];
  unreadCount: number;
}

const chats: Chat[] = [
  {
    id: '1',
    type: 'personal',
    name: 'Budi',
    messages: [
      { id: '1', sender: 'other', text: 'Halo, apa kabar?', timestamp: '10:00' },
      { id: '2', sender: 'self', text: 'Baik! Kamu?', timestamp: '10:01' },
    ],
    unreadCount: 0,
  },
  {
    id: '2',
    type: 'group',
    name: 'Proyek Baru',
    messages: [
      { id: '3', sender: 'other', text: 'Meeting jam 2 siang ya.', timestamp: '11:30' },
      { id: '4', sender: 'self', text: 'Oke, siap!', timestamp: '11:31' },
    ],
    unreadCount: 2,
  },
  {
    id: '3',
    type: 'broadcast',
    name: 'Pengumuman Penting',
    messages: [
      { id: '5', sender: 'self', text: 'Pengumuman: Besok libur!', timestamp: '12:00' },
    ],
    unreadCount: 0,
  },
];

const App: React.FC = () => {
  const [activeChat, setActiveChat] = useState<Chat | null>(chats[0] ?? null);

  const renderChatArea = () => {
    if (!activeChat) {
      return (
        <div className="flex items-center justify-center h-full text-gray-500">
          Pilih percakapan untuk memulai
        </div>
      );
    }

    const title = activeChat.name;
    const type = activeChat.type;

    return (
      <div className="flex flex-col h-full bg-gray-50">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 shadow-sm bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600">
              {title.charAt(0)}
            </div>
            <div className="font-semibold text-lg">{title}</div>
            <span className="text-sm text-gray-500 capitalize">({type})</span>
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeChat.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'self' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs md:max-w-md p-3 rounded-lg ${
                  msg.sender === 'self'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-800 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <input
              type="text"
              placeholder="Ketik pesan..."
              className="flex-1 p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 00.158.894c.367.24.84.346 1.31.346H16.29a1 1 0 001 1h-1a.998.998 0 00.941-.715l3-11a1 1 0 00-1.638-1.127z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen antialiased text-gray-800">
      <div className="flex flex-row h-full w-full overflow-hidden">
        {/* Sidebar */}
        <div className="flex flex-col w-1/3 border-r border-gray-200 bg-white md:w-1/4 lg:w-1/5">
          <div className="p-4 border-b border-gray-200 shadow-sm">
            <h1 className="text-2xl font-bold">Chats</h1>
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setActiveChat(chat)}
                className={`flex items-center p-4 cursor-pointer hover:bg-gray-100 transition-colors ${
                  activeChat?.id === chat.id ? 'bg-gray-100 border-l-4 border-blue-500' : ''
                }`}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-semibold">
                  {chat.name.charAt(0)}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="font-medium truncate">{chat.name}</span>
                    <span className="text-xs text-gray-500">{chat.messages.slice(-1)[0]?.timestamp}</span>
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {chat.messages.slice(-1)[0]?.text}
                  </div>
                </div>
                {chat.unreadCount > 0 && (
                  <span className="ml-2 px-2 py-1 text-xs font-semibold text-white bg-blue-500 rounded-full">
                    {chat.unreadCount}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Main Chat Area */}
        <div className="flex flex-col flex-1">
          {renderChatArea()}
        </div>
      </div>
    </div>
  );
};

export default App;
