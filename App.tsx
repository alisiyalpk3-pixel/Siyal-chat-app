
import React, { useState, useEffect, useRef } from 'react';
import { Sender, Message } from './types';
import { sendMessageToGemini, initializeChat } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import BotIcon from './components/icons/BotIcon';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
        initializeChat();
        setMessages([
            {
            id: 'init',
            text: "Hello! I'm Gemini, your AI assistant. How can I help you today?",
            sender: Sender.Bot,
            },
        ]);
    } catch (error) {
        console.error(error);
        setMessages([
             {
            id: 'init-error',
            text: "Failed to initialize Gemini. Please ensure your API key is set correctly.",
            sender: Sender.Bot,
            },
        ])
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: Sender.User,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const typingMessage: Message = {
        id: 'typing',
        text: '',
        sender: Sender.System,
    };
    setMessages((prev) => [...prev, typingMessage]);
    scrollToBottom();

    const botResponseText = await sendMessageToGemini(userMessage.text);
    
    setMessages((prev) => prev.filter(msg => msg.id !== 'typing'));

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponseText,
      sender: Sender.Bot,
    };

    setMessages((prev) => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="flex items-center p-4 bg-gray-800 border-b border-gray-700 shadow-md">
        <BotIcon className="w-8 h-8 text-indigo-400" />
        <h1 className="ml-3 text-xl font-bold">Gemini Chat</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
            {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
        </div>
      </main>
      <footer className="sticky bottom-0 left-0 right-0 max-w-4xl mx-auto w-full">
        <ChatInput
          input={input}
          setInput={setInput}
          handleSend={handleSend}
          isLoading={isLoading}
        />
      </footer>
    </div>
  );
};

export default App;
