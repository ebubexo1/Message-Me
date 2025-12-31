import { useState } from 'react'
import ChatSidebar from '../components/chat/ChatSidebar'
import ChatWindow from '../components/chat/ChatWindow'

const ChatPage = () => {
  const [selectedChat, setSelectedChat] = useState(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  
  // Mock chat data
  const [chats] = useState([
    {
      id: 1,
      name: 'John Doe',
      lastMessage: 'Hey, how are you?',
      time: '2:30 PM',
      unread: 2,
      avatar: '👨',
      online: true
    },
    {
      id: 2,
      name: 'Jane Smith',
      lastMessage: 'See you tomorrow!',
      time: '1:15 PM',
      unread: 0,
      avatar: '👩',
      online: false
    },
    {
      id: 3,
      name: 'Mike Johnson',
      lastMessage: 'Thanks for your help',
      time: '12:45 PM',
      unread: 5,
      avatar: '👨‍💼',
      online: true
    },
    {
      id: 4,
      name: 'Sarah Williams',
      lastMessage: 'Got it!',
      time: '11:20 AM',
      unread: 0,
      avatar: '👩‍💻',
      online: false
    },
    {
      id: 5,
      name: 'Team Group',
      lastMessage: 'Meeting at 3 PM',
      time: '10:00 AM',
      unread: 12,
      avatar: '👥',
      online: true
    }
  ])

  const handleSelectChat = (chat) => {
    setSelectedChat(chat)
    setIsSidebarOpen(false) // Close sidebar on mobile after selection
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <ChatSidebar 
        chats={chats}
        selectedChat={selectedChat}
        onSelectChat={handleSelectChat}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Chat Window */}
      <ChatWindow 
        selectedChat={selectedChat}
        onOpenSidebar={() => setIsSidebarOpen(true)}
      />
    </div>
  )
}

export default ChatPage