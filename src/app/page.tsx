import { ChatProvider } from '@/hooks/use-chat';
import ChatLayout from '@/components/chat-layout';
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  return (
    <ChatProvider>
      <main>
        <ChatLayout />
        <Toaster />
      </main>
    </ChatProvider>
  );
}
