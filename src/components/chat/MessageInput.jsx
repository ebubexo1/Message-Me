import { useState } from 'react'

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSendMessage(message)
      setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 bg-white">
      <div className="flex items-center gap-2">
        {/* Emoji Button */}
        <button
          type="button"
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition hidden sm:block"
        >
          😊
        </button>

        {/* Attachment Button */}
        <button
          type="button"
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition hidden sm:block"
        >
          📎
        </button>

        {/* Message Input */}
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 sm:py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!message.trim()}
          className={`
            p-2 sm:p-3 rounded-full transition-all
            ${message.trim() 
              ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </form>
  )
}

export default MessageInput