import { format } from 'date-fns';
import type { Message, User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface MessageBubbleProps {
  message: Message;
  currentUser: User;
}

export default function MessageBubble({ message, currentUser }: MessageBubbleProps) {
  if (message.type === 'notification') {
    return (
      <div className="text-center text-xs text-muted-foreground italic my-2">
        {message.text} - {format(new Date(message.timestamp), 'p')}
      </div>
    );
  }

  const isCurrentUser = message.user.id === currentUser.id;

  return (
    <div
      className={cn('flex items-end gap-2', {
        'justify-end': isCurrentUser,
      })}
    >
      {!isCurrentUser && (
        <Avatar className="h-8 w-8">
            <AvatarImage src={`https://avatar.vercel.sh/${message.user.username}.svg`} alt={message.user.username} />
          <AvatarFallback>{message.user.username.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'flex flex-col space-y-1 text-sm max-w-xs mx-2',
          isCurrentUser ? 'items-end' : 'items-start'
        )}
      >
        <div
          className={cn('px-4 py-2 rounded-lg inline-block', {
            'bg-primary text-primary-foreground rounded-br-none': isCurrentUser,
            'bg-muted rounded-bl-none': !isCurrentUser,
          })}
        >
          {!isCurrentUser && (
            <p className="font-bold text-xs mb-1 text-primary">{message.user.username}</p>
          )}
          <p className="whitespace-pre-wrap break-words">{message.text}</p>
          <span className="block text-xs opacity-70 mt-1 text-right">
            {format(new Date(message.timestamp), 'p')}
          </span>
        </div>
      </div>
    </div>
  );
}
