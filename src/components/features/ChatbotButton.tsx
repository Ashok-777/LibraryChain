import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Bot } from 'lucide-react';
import { Chatbot } from '@/components/features/Chatbot';

export function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 size-14 rounded-full bg-brand hover:bg-brand/90 shadow-lg z-40"
          size="icon"
        >
          <Bot className="size-6" />
        </Button>
      )}
      <Chatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
