import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Send, X, Minimize2, Maximize2 } from 'lucide-react';
import { CHATBOT_RESPONSES } from '@/constants/mockData';
import { getCurrentUser } from '@/lib/auth';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: CHATBOT_RESPONSES.greeting[0],
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const currentUser = getCurrentUser();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return CHATBOT_RESPONSES.greeting[Math.floor(Math.random() * CHATBOT_RESPONSES.greeting.length)];
    }

    if (lowerMessage.includes('issue') && lowerMessage.includes('book')) {
      return CHATBOT_RESPONSES.howToIssue;
    }

    if (lowerMessage.includes('return') && lowerMessage.includes('book')) {
      return CHATBOT_RESPONSES.howToReturn;
    }

    if (lowerMessage.includes('location') || lowerMessage.includes('where') || lowerMessage.includes('find book')) {
      return CHATBOT_RESPONSES.bookLocation;
    }

    if (lowerMessage.includes('fine') || lowerMessage.includes('fee') || lowerMessage.includes('payment')) {
      return CHATBOT_RESPONSES.fineInfo;
    }

    if (lowerMessage.includes('permission') || lowerMessage.includes('access') || lowerMessage.includes('can i')) {
      if (currentUser?.role === 'user') {
        return CHATBOT_RESPONSES.permissions.user;
      } else if (currentUser?.role === 'admin') {
        return CHATBOT_RESPONSES.permissions.admin;
      } else if (currentUser?.role === 'organization') {
        return CHATBOT_RESPONSES.permissions.organization;
      }
    }

    if (lowerMessage.includes('blockchain') || lowerMessage.includes('security') || lowerMessage.includes('hash')) {
      return CHATBOT_RESPONSES.blockchain;
    }

    return CHATBOT_RESPONSES.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`border-2 border-brand shadow-lg transition-all ${isMinimized ? 'w-80' : 'w-96'}`}>
        {/* Header */}
        <div className="bg-brand text-white p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Bot className="size-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold">LibraryChain Assistant</h3>
              <p className="text-xs text-white/80">AI-powered help</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20 size-8 p-0"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? <Maximize2 className="size-4" /> : <Minimize2 className="size-4" />}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20 size-8 p-0"
              onClick={onClose}
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>

        {/* Chat Area */}
        {!isMinimized && (
          <>
            <ScrollArea className="h-96 p-4 bg-bg-elevated" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-white dark:bg-slate-700 border border-border-default'
                      }`}
                    >
                      <p className={`text-sm ${
                        msg.sender === 'user' ? 'text-white' : 'text-slate-900 dark:text-slate-100'
                      }`}>{msg.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.sender === 'user' ? 'text-white/70' : 'text-text-muted'
                        }`}
                      >
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-border-default bg-white rounded-b-lg">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask me anything..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <Button onClick={handleSend} className="bg-brand hover:bg-brand/90">
                  <Send className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-text-muted mt-2">
                Try asking: "How do I issue a book?" or "Where is a book located?"
              </p>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
