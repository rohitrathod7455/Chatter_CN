"use client";

import { useChat } from '@/hooks/use-chat';
import UsernamePrompt from './username-prompt';
import UserList from './user-list';
import ChatArea from './chat-area';
import MessageInput from './message-input';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { MessageSquareText } from 'lucide-react';

export default function ChatLayout() {
  const { user, users } = useChat();

  if (!user) {
    return <UsernamePrompt />;
  }

  return (
    <div className="h-screen bg-background">
      <SidebarProvider>
          <Sidebar>
              <UserList users={users} />
          </Sidebar>
          <SidebarInset>
              <div className="flex flex-col h-full">
                  <header className="flex items-center justify-between p-4 border-b md:hidden">
                      <div className="flex items-center gap-2">
                          <MessageSquareText className="w-8 h-8 text-primary" />
                          <h1 className="text-2xl font-bold">ChatterVerse</h1>
                      </div>
                      <SidebarTrigger />
                  </header>
                  <div className="flex flex-col flex-auto flex-shrink-0 rounded-none bg-card h-full md:m-4 md:rounded-2xl md:shadow-lg">
                      <ChatArea />
                      <MessageInput />
                  </div>
              </div>
          </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
