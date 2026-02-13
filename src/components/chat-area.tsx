"use client";

import { useEffect, useRef } from 'react';
import { useChat } from '@/hooks/use-chat';
import MessageBubble from './message-bubble';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ChatArea() {
  const { messages, user } = useChat();
  const viewPortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewPortRef.current) {
        viewPortRef.current.scrollTo({ top: viewPortRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <ScrollArea className="flex-1 p-4" viewportRef={viewPortRef}>
      <div className="space-y-4">
        {messages.map((msg) => (
          user && <MessageBubble key={msg.id} message={msg} currentUser={user} />
        ))}
      </div>
    </ScrollArea>
  );
}
