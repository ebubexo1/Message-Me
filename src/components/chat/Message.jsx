const Message = ({ message }) => {
  const isMe = message.sender === 'me'

  return (
    <div className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar (only for other users) */}
      {!isMe && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-lg flex-shrink-0">
          {message.avatar}
        </div>
      )}

      {/* Message Bubble */}
      <div className={`
        max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg
        px-4 py-2 rounded-2xl shadow-sm
        ${isMe 
          ? 'bg-blue-600 text-white rounded-br-none' 
          : 'bg-white text-gray-900 rounded-bl-none border border-gray-200'
        }
      `}>
        <p className="text-sm sm:text-base break-words">{message.text}</p>
        <p className={`text-xs mt-1 ${isMe ? 'text-blue-100' : 'text-gray-500'}`}>
          {message.time}
        </p>
      </div>
    </div>
  )
}

export default Message