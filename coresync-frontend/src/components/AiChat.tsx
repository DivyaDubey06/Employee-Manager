'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'user' | 'core';
  text: string;
  timestamp: string;
}

export const AiChat: React.FC = () => {
  const { currentUser, currentRole, employees, tasks, projects } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chatbot welcome message based on role
  useEffect(() => {
    if (currentUser) {
      setMessages([
        {
          id: 'welcome',
          sender: 'core',
          text: `Hello ${currentUser.name}! I am "Core", your Intelligent Workforce Co-Pilot. As the ${currentUser.designation} (${currentRole}), how can I assist you with performance reviews, leave approvals, check-ins, or projects today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [currentUser, currentRole]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response based on contextual heuristic keywords
    setTimeout(() => {
      let replyText = '';
      const text = userText.toLowerCase();

      if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
        replyText = `Hello! How can I help you today? I can summarize projects, check leave categories, or list pending tasks.`;
      } else if (text.includes('leave') || text.includes('sick') || text.includes('casual')) {
        replyText = `CoreSync offers 6 leave categories: Casual Leave, Sick Leave, Emergency Leave, Paid Leave, Maternity, and Paternity. Employees can apply on the Attendance/Leave page. Your manager, ${
          currentUser?.managerId ? employees.find(e => e.id === currentUser.managerId)?.name : 'Sophia Vance'
        }, will review the submission.`;
      } else if (text.includes('project') || text.includes('task') || text.includes('todo')) {
        const myTasks = tasks.filter((t) => t.assigneeId === currentUser?.id);
        if (myTasks.length > 0) {
          replyText = `You are currently assigned to the following tasks:\n` +
            myTasks.map((t, idx) => `${idx + 1}. [${t.status}] ${t.name} (Priority: ${t.priority}, Due: ${t.deadline})`).join('\n');
        } else {
          replyText = `I couldn't find any direct tasks assigned to you. However, there are ${projects.length} active projects in the organization, including "${projects[0].name}".`;
        }
      } else if (text.includes('performance') || text.includes('review') || text.includes('score')) {
        if (currentRole === 'MANAGER' || currentRole === 'ADMIN' || currentRole === 'SUPER_ADMIN') {
          replyText = `Manager Intelligence Panel: You have pending performance evaluations for this cycle. You can complete them on the Performance tab using the 8-category 1-5 star criteria (Technical, Communication, Teamwork, Problem Solving, Leadership, Time Management, Adaptability, Innovation).`;
        } else {
          replyText = `Your latest performance evaluation grade is EXCELLENT (Overall Score: 4.60/5.0) submitted by David Miller. Key strength identified: Next.js frontend architecture. You can review all records in the Performance tab.`;
        }
      } else if (text.includes('security') || text.includes('hack') || text.includes('malware') || text.includes('cyber')) {
        replyText = `CoreSync AI maintains active cybercrime and intrusion monitoring. If you detect suspicious activity, immediately submit an alert in the "Incident Center". Our systems log all session IPs and User Agents to protect employee privacy.`;
      } else if (text.includes('policy') || text.includes('rules')) {
        replyText = `CoreSync Employee Policy Code: core working hours are 9:00 AM - 6:00 PM, with check-ins logged daily. Break times are calculated to monitor workplace exhaustion. Standard leave requests must be filed 3 days in advance.`;
      } else {
        replyText = `Understood. I've logged your query regarding "${userText}". To connect CoreSync AI with live external LLMs, add your OpenAI API credential in the backend configurations. Is there any specific performance metric, calendar deadline, or project task list I can retrieve for you?`;
      }

      const coreMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'core',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, coreMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-sage flex items-center justify-center text-white shadow-xl hover:bg-sage-dark transition-colors cursor-pointer relative"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-peach opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-accent-peach text-[9px] text-slate-800 font-bold items-center justify-center">1</span>
          </span>
        )}
      </motion.button>

      {/* Chat Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="absolute bottom-18 right-0 w-[380px] h-[520px] rounded-3xl glass-panel shadow-2xl flex flex-col overflow-hidden border border-sage-light/60"
          >
            {/* Chat Header */}
            <div className="p-4 bg-sage text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-none flex items-center gap-1.5">
                    Core AI <Sparkles className="w-3 h-3 text-accent-gold" />
                  </h3>
                  <span className="text-[10px] text-mint-light font-medium">Active Assistant Co-Pilot</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message History */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-ivory/50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3.5 text-xs shadow-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-sage text-white rounded-tr-none'
                        : 'bg-white text-slate-800 border border-sage-light/30 rounded-tl-none whitespace-pre-line'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className={`text-[9px] block text-right mt-1.5 ${msg.sender === 'user' ? 'text-white/70' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-none p-3 border border-sage-light/30 shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-sage-light/30 flex gap-2">
              <input
                type="text"
                placeholder="Ask Core (e.g. 'leaves', 'my tasks', 'security')..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 text-xs border border-sage-light rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage focus:border-sage bg-slate-50"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-sage hover:bg-sage-dark text-white flex items-center justify-center shadow-md transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
