"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import type { User, Message } from '@/lib/types';
import { useToast } from './use-toast';

interface ChatContextType {
  user: User | null;
  users: User[];
  messages: Message[];
  joinChat: (username: string) => void;
  sendMessage: (text: string) => void;
  leaveChat: () => void;
  error: string | null;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

let socket: Socket;

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Connect to the socket server
    socket = io();

    socket.on('connect', () => {
      console.log('Connected to socket server');
    });

    socket.on('user_joined', (newUser: User) => {
      setUser(newUser);
      setError(null);
    });

    socket.on('join_error', (errorMessage: string) => {
        setError(errorMessage);
        toast({
            title: "Error joining chat",
            description: errorMessage,
            variant: "destructive"
        })
    });

    socket.on('active_users', (activeUsers: User[]) => {
      setUsers(activeUsers);
    });

    socket.on('new_message', (message: Message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    socket.on('notification', (notification: Message) => {
      setMessages((prevMessages) => [...prevMessages, notification]);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from socket server');
    });

    return () => {
      socket.disconnect();
    };
  }, [toast]);

  const joinChat = (username: string) => {
    if (username.trim()) {
      if (socket.disconnected) {
        socket.connect();
      }
      socket.emit('join', username.trim());
    }
  };

  const sendMessage = (text: string) => {
    if (text.trim() && user) {
      const messageData = {
        text,
        user,
        id: Date.now().toString(),
        timestamp: Date.now(),
        type: 'message' as const,
      };
      socket.emit('send_message', messageData);
    }
  };

  const leaveChat = () => {
    if (socket) {
      socket.disconnect();
    }
    setUser(null);
    setUsers([]);
    setMessages([]);
    setError(null);
  };

  return (
    <ChatContext.Provider value={{ user, users, messages, joinChat, sendMessage, leaveChat, error }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
