"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Mic, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface CuriosityChatProps {
  viewportBounds?: any;
}

export default function CuriosityChat({ viewportBounds }: CuriosityChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI Mars exploration companion. Ask me anything about Mars features, geology, or what you're currently viewing!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Mock AI response (replace with actual API call)
    setTimeout(() => {
      const responses = [
        "That's a great question! Based on your current viewport, I can see you're looking at an interesting region of Mars.",
        "Olympus Mons is the largest volcano in our solar system, standing about 21 km (13 miles) high - nearly three times the height of Mount Everest!",
        "Valles Marineris is a vast canyon system that stretches over 4,000 km across the Martian surface. It's one of the largest canyons in the solar system.",
        "The features you're viewing show evidence of ancient water flow. Mars likely had liquid water on its surface billions of years ago.",
        "I'm analyzing the geological features in your current view. Would you like me to highlight specific formations?",
      ];

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-black/90 backdrop-blur border border-mars-red/30 rounded-lg flex flex-col h-full text-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-bold text-mars-red">Curiosity Companion</h2>
        <p className="text-xs text-gray-400 mt-1">AI-powered Mars exploration guide</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-mars-red text-white'
                  : 'bg-white/10 text-gray-100'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <p className="text-xs opacity-60 mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/10 rounded-lg p-3">
              <Loader2 className="w-4 h-4 animate-spin text-mars-red" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="border-mars-red/50 shrink-0"
            title="Voice input (coming soon)"
          >
            <Mic className="w-4 h-4" />
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about Mars features..."
            className="bg-black/50 border-gray-600"
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-mars-red hover:bg-mars-orange shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
