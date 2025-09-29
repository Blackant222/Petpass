'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { Pet } from '@/lib/types';
import { getChatbotResponse } from '@/app/actions';
import { Bot, Loader2, Send, User } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type Message = {
  id: number;
  role: 'user' | 'bot';
  text: string;
};

const predefinedQueries = [
  'What are common symptoms of an ear infection?',
  'When is the next vaccination due?',
  'Summarize my pet\'s recent health.',
];

export function ChatWindow({
  pet,
  healthTimeline,
}: {
  pet: Pet;
  healthTimeline: string;
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'bot',
      text: `Hello! I'm PetPal, your AI assistant. How can I help you with ${pet.name}'s health today?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (query?: string) => {
    const userMessage = query || input;
    if (!userMessage.trim()) return;

    const newMessages: Message[] = [
      ...messages,
      { id: Date.now(), role: 'user', text: userMessage },
    ];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const result = await getChatbotResponse(
      pet.name,
      userMessage,
      healthTimeline
    );

    setIsLoading(false);

    if (result.success) {
      setMessages([
        ...newMessages,
        { id: Date.now() + 1, role: 'bot', text: result.answer! },
      ]);
    } else {
      setMessages([
        ...newMessages,
        {
          id: Date.now() + 1,
          role: 'bot',
          text: `Sorry, I encountered an error: ${result.error}`,
        },
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Chat with PetPal about {pet.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex items-start gap-3',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'bot' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      <Bot />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg px-4 py-2 flex items-center">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <div className="flex flex-col w-full gap-2">
            <div className="flex flex-wrap gap-2">
                {predefinedQueries.map((query) => (
                    <Button key={query} variant="outline" size="sm" onClick={() => handleSendMessage(query)} disabled={isLoading}>
                        {query}
                    </Button>
                ))}
            </div>
            <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
                <Input
                    type="text"
                    placeholder="Type your message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={isLoading}
                    autoComplete="off"
                />
                <Button type="submit" disabled={isLoading || !input.trim()}>
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
      </CardFooter>
    </Card>
  );
}
