import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, User, Bot, AlertCircle } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Hi! I am Model-03, a live AI assistant trained on Prathamesh's profile. Ask me anything about his BFM background, tours & travels project, cinematography ambition, or technical skills!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle scroll lock when chat is open on mobile
  useEffect(() => {
    if (isOpen && window.innerWidth < 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setError(null);
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      // Graceful local fallback answers based on matching keywords
      setTimeout(() => {
        let reply = "I'm running locally right now without an API key. But I can tell you that Prathamesh is a BFM student at Mumbai University, builds cool AI products, and loves cinematography!";
        const query = userMessage.toLowerCase();
        
        if (query.includes('project') || query.includes('work') || query.includes('tours')) {
          reply = "Prathamesh has built 'Prathamesh Tours & Travels' (a live vehicle booking platform) and designed the brand identity for 'Grow Ventures'.";
        } else if (query.includes('skills') || query.includes('excel') || query.includes('tally')) {
          reply = "He is proficient in Excel, Tally Prime with GST, MS-CIT, Canva, video editors, and prompt engineering.";
        } else if (query.includes('cinematography') || query.includes('film') || query.includes('director')) {
          reply = "His ultimate dream is directing films! He is obsessed with framing, composition, and visual storytelling.";
        } else if (query.includes('bfm') || query.includes('college') || query.includes('study')) {
          reply = "He is in his second year studying BFM (Financial Markets) at Mumbai University, giving him a strong foundation in business and economics.";
        }
        
        setMessages(prev => [...prev, { role: 'model', text: reply }]);
        setIsLoading(false);
      }, 800);
      return;
    }

    try {
      const systemPrompt = `You are a helpful, professional, and slightly creative AI portfolio assistant representing Prathamesh Kale. 
Prathamesh is in his 2nd year studying BFM (Financial Markets) at Mumbai University.
He has strong leadership, project orchestration, and communication skills.
His ultimate ambition is directing films, driven by his passion for cinematography, framing, and visual storytelling.
His technical skills include MS-CIT, Tally Prime with GST, advanced Excel, Canva, video editing, and prompt engineering/AI product building.
His projects:
1. Prathamesh Tours & Travels: A live touring & travel platform with vehicle booking.
2. Grow Ventures Identity: Professional brand design and print layout for a VC firm.

Answer the user's questions about Prathamesh concisely and confidently in first-person plural ("We" or "Prathamesh does..."). Avoid using markdown headings or list blocks in your responses; keep it paragraph-based and clean.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `${systemPrompt}\n\nUser Question: ${userMessage}`
                  }
                ]
              }
            ],
            generationConfig: {
              maxOutputTokens: 300,
              temperature: 0.7,
            }
          })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch from Gemini API');
      }

      const data = await response.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't process that query. Please ask me again!";
      
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the model. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Sparkle/Chat Trigger Button */}
      <div className="fixed bottom-6 right-6 z-[2001] pointer-events-auto">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 shadow-2xl transition-all duration-300 active:scale-95 cursor-pointer bg-gradient-to-r from-zinc-900 to-zinc-950`}
          style={{
            boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 10px rgba(255,255,255,0.05)'
          }}
          whileHover={{ y: -2 }}
        >
          <div className="relative">
            <MessageSquare className="w-4 h-4 text-sage" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/80">Model-03</span>
        </motion.button>
      </div>

      {/* Slide-in Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 w-[calc(100vw-48px)] md:w-96 h-[480px] z-[2002] rounded-2xl border border-white/10 bg-[#070707]/98 backdrop-blur-xl shadow-3xl overflow-hidden flex flex-col pointer-events-auto"
            style={{
              boxShadow: '0 25px 60px -15px rgba(0,0,0,0.9)'
            }}
          >
            {/* Header */}
            <div className="flex-none flex items-center justify-between px-5 py-4 border-b border-white/8 bg-white/[0.01]">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-sage/10 border border-sage/20 flex items-center justify-center text-sage">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="font-mono text-[7px] uppercase tracking-[0.25em] text-sage block leading-none">Live Agent</span>
                  <span className="font-serif text-[11px] text-white tracking-wide mt-0.5 block leading-none">Gemini-3-Live</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/5 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`flex-none w-6 h-6 rounded-full flex items-center justify-center border text-white/70 ${msg.role === 'user' ? 'bg-zinc-800 border-zinc-700' : 'bg-sage/10 border-sage/20'}`}>
                    {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5 text-sage" />}
                  </div>
                  <div className={`p-3 rounded-xl font-sans text-xs leading-relaxed ${msg.role === 'user' ? 'bg-zinc-800 text-white' : 'bg-white/[0.03] border border-white/5 text-zinc-300'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 max-w-[85%]">
                  <div className="flex-none w-6 h-6 rounded-full flex items-center justify-center border bg-sage/10 border-sage/20 text-white/70">
                    <Bot className="w-3.5 h-3.5 text-sage" />
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-zinc-400 font-sans text-xs flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/5 border border-red-500/15 text-red-400 font-mono text-[9px] uppercase tracking-wider flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-none" />
                  <span>{error}</span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input form */}
            <form onSubmit={handleSend} className="flex-none p-4 border-t border-white/8 bg-white/[0.01] flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about Prathamesh..."
                className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white font-sans text-xs placeholder-white/30 focus:outline-none focus:border-sage/40 transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex-none w-9 h-9 rounded-full bg-sage text-zinc-950 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer active:scale-95 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
