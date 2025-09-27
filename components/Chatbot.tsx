import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Chat } from '@google/genai';
import { startChat } from '../services/geminiService';
import { ChatMessage } from '../types';

const TypingIndicator: React.FC = () => (
  <div className="flex items-center space-x-1.5">
    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-pulse"></div>
  </div>
);

interface ChatbotProps {
  language: 'ar' | 'en';
}

const Chatbot: React.FC<ChatbotProps> = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const isRTL = language === 'ar';

  const initializeChat = useCallback(() => {
    chatSessionRef.current = startChat(language);
    const welcomeMessage = isRTL 
      ? "أهلاً بك! أنا مساعدك الذكي للأجهزة الطبية. كيف يمكنني مساعدتك اليوم؟"
      : "Welcome! I'm your smart assistant for medical devices. How can I help you today?";
    setMessages([{ role: 'model', parts: welcomeMessage }]);
  }, [language, isRTL]);

  useEffect(() => {
    if (isOpen) {
      initializeChat();
    }
  }, [isOpen, initializeChat]);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chatSessionRef.current) return;

    const userMessage: ChatMessage = { role: 'user', parts: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await chatSessionRef.current.sendMessageStream({ message: input });
      
      let modelResponse = '';
      setMessages(prev => [...prev, { role: 'model', parts: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage && lastMessage.role === 'model') {
            lastMessage.parts = modelResponse;
          }
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage = isRTL ? "عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى." : "Sorry, something went wrong. Please try again.";
      setMessages(prev => {
         const newMessages = [...prev];
         const lastMessage = newMessages[newMessages.length - 1];
         if (lastMessage && lastMessage.role === 'model' && lastMessage.parts === '') {
            lastMessage.parts = errorMessage;
         } else {
            newMessages.push({ role: 'model', parts: errorMessage });
         }
         return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, isRTL]);

  return (
    <>
      <div className={`fixed bottom-5 ${isRTL ? 'left-5' : 'right-5'} transition-all duration-300 z-50 ${isOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-teal-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-3xl hover:bg-teal-700 transition-all transform hover:scale-110"
          aria-label="Open Chat"
        >
          <i className="fa-solid fa-robot"></i>
        </button>
      </div>

      <div className={`fixed bottom-5 ${isRTL ? 'left-5' : 'right-5'} w-[calc(100vw-40px)] h-[70vh] sm:w-96 sm:h-[500px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col transition-transform duration-300 ease-out z-50 ${isOpen ? 'transform-none' : 'translate-y-[120%]'}`}>
        <header className="bg-teal-600 dark:bg-teal-700 text-white p-4 rounded-t-2xl flex justify-between items-center">
          <h3 className="font-bold text-lg">{isRTL ? 'المساعد الذكي' : 'AI Assistant'}</h3>
          <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200" aria-label="Close Chat">
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </header>

        <div ref={chatBodyRef} className="flex-1 p-4 overflow-y-auto bg-gray-100 dark:bg-gray-900 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 rounded-2xl max-w-[80%] whitespace-pre-wrap ${msg.role === 'user' ? 'bg-teal-500 text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none'}`}>
                {msg.parts}
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex items-end gap-2 justify-start">
               <div className="p-3 rounded-2xl bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none">
                 <TypingIndicator />
               </div>
             </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-b-2xl">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isRTL ? 'اسأل عن جهاز...' : 'Ask about a device...'}
              disabled={isLoading}
              className={`w-full py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${isRTL ? 'pr-12 pl-4' : 'pl-4 pr-12'}`}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={`absolute inset-y-0 w-10 h-10 flex items-center justify-center text-teal-600 dark:text-teal-400 disabled:text-gray-400 dark:disabled:text-gray-500 hover:bg-teal-100 dark:hover:bg-gray-600 disabled:hover:bg-transparent rounded-full transition-colors ${isRTL ? 'left-1' : 'right-1'}`}
              aria-label="Send message"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Chatbot;