'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello! I\'m the Satellite Program AI Assistant. I can help you with delay analysis, risk assessment, and decision insights. What would you like to know?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateResponse = async (query: string): Promise<string> => {
    // Simulate AI response based on query
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('delay') || lowerQuery.includes('schedule')) {
      return 'Based on current project data:\n\n- Chandrayaan-4: 20 days behind schedule in manufacturing phase\n- ADITYA-L1: 112 days delayed in payload specification\n\nRecommendation: Accelerate critical path activities and increase resources for testing phases. Consider parallel execution where feasible.';
    } else if (lowerQuery.includes('budget') || lowerQuery.includes('financial')) {
      return 'Financial Status Summary:\n\n- Total Budget: ₹1,250M\n- Total Spent: ₹906M (72.5%)\n- Utilization Rate: 72.5%\n\nProjects at Risk:\n- Chandrayaan-4: 75% utilized (on track)\n- ADITYA-L1: 45% utilized (adequate reserves)\n- GAGAN: 88% utilized (monitor closely)\n\nAction: Review spending forecasts for Q3/Q4 2024.';
    } else if (lowerQuery.includes('risk')) {
      return 'Current Risk Assessment:\n\n🔴 Critical Risks: 1\n- Supply chain delays affecting component delivery (Critical)\n\n🟠 High Risks: 2\n- Budget overrun in manufacturing\n- Schedule slippage due to testing delays\n\nRecommendations:\n1. Activate vendor backup agreements\n2. Expedite procurement for long-lead items\n3. Increase testing resources\n4. Weekly risk review meetings';
    } else if (lowerQuery.includes('team') || lowerQuery.includes('resource')) {
      return 'Team Resource Overview:\n\n- Total Team Members: 5 active\n- Current Allocation: 100% across projects\n- Specialist Skills: Aerospace Engineering (2), Systems Engineering (1), Program Management (2)\n\nResource Constraints:\n- GAGAN project requires 3 additional members by June\n- Recommended: Hire specialized contractor for electrical testing\n- Consider knowledge transfer program for junior team members';
    } else {
      return 'I can help you with:\n- Project Delay Analysis\n- Budget & Financial Forecasting\n- Risk Assessment & Mitigation\n- Team Resource Planning\n- Decision Support\n\nPlease ask about any of these topics or specific project details.';
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate API call
    setTimeout(async () => {
      const response = await generateResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Assistant</h1>
        <p className="text-muted-foreground mt-2">Get intelligent insights for program management decisions</p>
      </div>

      <Card className="h-[calc(100vh-200px)] flex flex-col">
        <CardHeader className="border-b border-border">
          <CardTitle>Decision Intelligence Chat</CardTitle>
          <CardDescription>Ask about delays, risks, budgets, and resources</CardDescription>
        </CardHeader>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="border-t border-border p-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about delays, risks, budget, team..."
              disabled={loading}
            />
            <Button
              type="submit"
              disabled={loading || !input.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
