import { useState } from 'react'
import Message from './Message'
import MessageInput from './MessageInput'

const ChatWindow = ({ selectedChat, onOpenSidebar }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey! How's it going?",
      sender: 'other',
      time: '2:25 PM',
      avatar: '👨'
    },
    {
      id: 2,
      text: "I'm doing great, thanks! How about you?",
      sender: 'me',
      time: '2:26 PM'
    },
    {
      id: 3,
      text: "Pretty good! I wanted to ask you about the project deadline.",
      sender: 'other',
      time: '2:27 PM',
      avatar: '👨'
    },
    {
      id: 4,
      text: "Sure! The deadline is next Friday. We should be on track.",
      sender: 'me',
      time: '2:28 PM'
    },
    {
      id: 5,
      text: "Awesome! Let me know if you need any help.",
      sender: 'other',
      time: '2:30 PM',
      avatar: '👨'
    }
  ])

  const handleSendMessage = (text) => {
    const newMessage = {
      id: messages.length + 1,
      text,
      sender: 'me',
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }
    setMessages([...messages, newMessage])
  }

  if (!selectedChat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="text-6xl mb-4">💬</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Welcome to Chat</h2>
          <p className="text-gray-500 mb-6">Select a conversation to start messaging</p>
          <button 
            onClick={onOpenSidebar}
            className="lg:hidden bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Open Chats
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button 
            onClick={onOpenSidebar}
            className="lg:hidden text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition"
          >
            ☰
          </button>

          {/* Avatar */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-xl">
              {selectedChat.avatar}
            </div>
            {selectedChat.online && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            )}
          </div>

          {/* Chat Info */}
          <div className="flex-1">
            <h2 className="font-semibold text-gray-900">{selectedChat.name}</h2>
            <p className="text-xs text-gray-500">
              {selectedChat.online ? 'Active now' : 'Last seen recently'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition hidden sm:block">
              📞
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition hidden sm:block">
              📹
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
              ⋮
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
      </div>

      {/* Message Input */}
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  )
}

export default ChatWindow