import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Send, Bot, User as UserIcon } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'

const QUICK_REPLIES = [
  "How does gamification work?",
  "How do I request blood?",
  "What is the donation process?",
  "Show me the platform tutorial",
]

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: 'Hello! I am Hayat AI Assistant. How can I help you today? You can ask me about donating, requesting blood, or how our rewards work.' }
  ])
  const [input, setInput] = useState('')
  const msgsEndRef = useRef(null)

  const scrollToBottom = () => {
    msgsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (text) => {
    if (!text.trim()) return
    
    // Add user message
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text }])
    setInput('')
    
    // Mock bot reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'bot', 
        text: `(Placeholder for AI response) I understand you are asking about: "${text}". The AI backend team is linking this to the RAG knowledge base.` 
      }])
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col">
      <PremiumBackground />
      <Navbar />

      <div className="flex-1 max-w-[800px] w-full mx-auto px-6 pt-28 pb-10 flex flex-col">
        <div className="mb-6">
          <h1 className="font-outfit font-black text-3xl">AI Assistant</h1>
          <p className="text-gray-500 text-sm mt-1">Ask questions about Hayat platform features</p>
        </div>

        <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden min-h-[500px]">
          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-[#E11D48]' : 'bg-purple-600'}`}>
                  {msg.role === 'user' ? <UserIcon size={18} /> : <Bot size={20} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#E11D48] text-white rounded-tr-sm' 
                    : 'bg-white/10 text-gray-200 rounded-tl-sm border border-white/5'
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
            <div ref={msgsEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-6 py-4 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-white/5 bg-[#0F0F18]/80">
            {QUICK_REPLIES.map((reply, i) => (
              <button
                key={i}
                onClick={() => handleSend(reply)}
                className="whitespace-nowrap bg-white/5 hover:bg-white/10 border border-white/10 text-purple-300 text-xs px-4 py-2 rounded-full transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-5 border-t border-white/10 bg-[#0F0F18]">
            <div className="flex items-center gap-3">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white outline-none focus:border-purple-500/50"
              />
              <button 
                onClick={() => handleSend(input)}
                className="w-12 h-12 rounded-xl bg-purple-600 hover:bg-purple-500 flex items-center justify-center transition-colors flex-shrink-0"
              >
                <Send size={18} fill="currentColor" />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
