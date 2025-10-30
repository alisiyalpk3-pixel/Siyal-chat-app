
import React from 'react';
import { Sender, Message } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';
import TypingIndicator from './TypingIndicator';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const Avatar = () => {
    if (isUser) {
      return <UserIcon className="w-8 h-8 text-gray-400" />;
    }
    return <BotIcon className="w-8 h-8 text-indigo-400" />;
  };

  return (
    <div className={`flex items-start gap-3 my-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className="flex-shrink-0 p-2 bg-gray-800 rounded-full">
        <Avatar />
      </div>
      <div
        className={`px-4 py-3 rounded-xl max-w-lg break-words ${
          isUser
            ? 'bg-indigo-600 text-white rounded-br-none'
            : 'bg-gray-700 text-gray-200 rounded-bl-none'
        }`}
      >
        {message.sender === Sender.System ? <TypingIndicator /> : <p className="prose prose-invert prose-p:my-0 prose-headings:my-1">{message.text}</p>}
      </div>
    </div>
  );
};

export default ChatMessage;
