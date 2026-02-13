import type { User } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, LogOut } from 'lucide-react';
import { SidebarHeader, SidebarContent, useSidebar, SidebarFooter } from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Button } from '@/components/ui/button';
import { useChat } from '@/hooks/use-chat';

interface UserListProps {
  users: User[];
}

export default function UserList({ users }: UserListProps) {
  const { state } = useSidebar();
  const { leaveChat } = useChat();

  return (
    <>
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-lg text-foreground bg-muted h-10 w-10">
                <Users className="w-6 h-6" />
            </div>
            {state === 'expanded' && <div className="ml-2 font-bold text-xl">Active Users ({users.length})</div>}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full">
            <TooltipProvider>
                <div className="p-2 space-y-1">
                {users.map((u) => (
                    <Tooltip key={u.id} delayDuration={0}>
                    <TooltipTrigger asChild>
                        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent cursor-default">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={`https://avatar.vercel.sh/${u.username}.svg`} alt={u.username} />
                                <AvatarFallback>{u.username.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            {state === 'expanded' && <span className="font-medium truncate">{u.username}</span>}
                        </div>
                    </TooltipTrigger>
                    {state === 'collapsed' && (
                        <TooltipContent side="right">
                        <p>{u.username}</p>
                        </TooltipContent>
                    )}
                    </Tooltip>
                ))}
                </div>
            </TooltipProvider>
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter className="p-2 mt-auto border-t">
        <TooltipProvider>
            <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" onClick={leaveChat} className="w-full justify-start data-[state=collapsed]:justify-center" data-state={state}>
                        <LogOut className="h-4 w-4" />
                        {state === 'expanded' && <span className="ml-2">Leave Chat</span>}
                    </Button>
                </TooltipTrigger>
                {state === 'collapsed' && (
                    <TooltipContent side="right">
                        <p>Leave Chat</p>
                    </TooltipContent>
                )}
            </Tooltip>
        </TooltipProvider>
      </SidebarFooter>
    </>
  );
}
