"use client";

import { useState } from 'react';
import { useChat } from '@/hooks/use-chat';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { MessageSquareText } from 'lucide-react';

export default function UsernamePrompt() {
  const [username, setUsername] = useState('');
  const { joinChat, error } = useChat();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    joinChat(username);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-background">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <MessageSquareText className="w-12 h-12 text-primary"/>
            </div>
          <CardTitle className="text-3xl font-bold">ChatterVerse</CardTitle>
          <CardDescription>Enter a username to join the chat</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g., John Doe"
                required
              />
            </div>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={!username.trim()}>
              Join Chat
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
