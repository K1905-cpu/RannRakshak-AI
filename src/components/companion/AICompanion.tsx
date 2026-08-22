import React, { useState, useRef, useEffect } from 'react';
import { Bot, Mic, Send, X, Sparkles, AlertCircle, HelpCircle, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { createSpeechRecognizer, isSpeechRecognitionSupported } from '../../utils/speechRecognition';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  reasons?: string[];
  suggestedAction?: { label: string; onClick: () => void };
}

export const AICompanion: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const { rerouteDestination, addToast } = useApp();
  const { t } = useLanguage();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Namaste! I am RannRakshak Companion, your local Agentic AI eco-tourism guide. How can I assist your journey through the Rann of Kutch today?',
      reasons: [
        'Agentic AI loaded with deterministic Carrying Capacity & Tourist Load forecasting models.',
        'Operates 100% locally without external API key dependencies.'
      ]
    }
  ]);

  const quickQuestions = [
    t('qDhordoCrowded'),
    t('qBestTime'),
    t('qEcoActivities'),
    t('qArtisanExp'),
    t('qPlan2Day'),
    t('qReduceImpact'),
    t('qLowestCrowd')
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Process deterministic local AI logic
    setTimeout(() => {
      let botResponse = '';
      let reasons: string[] | undefined;

      const lower = userText.toLowerCase();
      if (lower.includes('dhordo') || lower.includes('crowded') || lower.includes('lowest crowd') || lower.includes('ભીડ') || lower.includes('भीड़')) {
        botResponse = 'Dhordo is currently at peak capacity (91%). I strongly recommend visiting Hodka Village (42% crowd) or Nirona Crafts Village (29% crowd) instead!';
        reasons = [
          'Dhordo salt crust zone is experiencing extreme tourist pressure.',
          'Hodka offers authentic mud-house Bhunga eco-resorts and 94 Eco Score.',
          'Nirona features world-renowned Rogan Art & Copper Bell craftsmen.'
        ];
      } else if (lower.includes('best time') || lower.includes('when') || lower.includes('સમય') || lower.includes('समय')) {
        botResponse = 'The best visiting window for White Rann is early morning (06:00 - 08:30) or late evening post 20:00 to avoid sunset crowd bottlenecks (15:00 - 18:00).';
        reasons = [
          'Hourly load forecasts indicate 75% peak crowding between 15:00 and 18:30.',
          'Early morning visits provide 40% cooler temperatures and pristine salt crust photography.'
        ];
      } else if (lower.includes('artisan') || lower.includes('craft') || lower.includes('કારીગર') || lower.includes('कारीगर')) {
        botResponse = 'Explore Nirona for Rogan Art & Copper Bells, Khavda for Ajrakh natural block printing & terracotta pottery, or Hodka for Lippan mud-mirror embroidery.';
        reasons = [
          '100% of workshop fees directly empower local Kutchi artisan families.',
          'Increases your trip Community Benefit score by +15 points.'
        ];
      } else if (lower.includes('impact') || lower.includes('eco') || lower.includes('અસર') || lower.includes('प्रभाव')) {
        botResponse = 'Carry reusable stainless steel water bottles, stay in village homestays, support certified local artisans, and avoid leaving trash in salt crust areas.';
        reasons = [
          'Water stress in desert zones reaches 42% during peak tourism season.',
          'Zero single-use plastic usage saves ~1.8kg waste per visitor.'
        ];
      } else {
        botResponse = 'I am monitoring all 5 AI Agents across Kutch. You can generate a custom multi-day sustainable itinerary or inspect eco-zones in real time!';
        reasons = ['Cooperative Agent pipeline constantly balancing capacity & community benefit.'];
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botResponse,
        reasons
      };

      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const handleVoiceInput = () => {
    if (!isSpeechRecognitionSupported()) {
      addToast('Voice Input Unsupported', 'Speech recognition is not supported in this browser environment. Please type your query.', 'warning');
      return;
    }

    setIsListening(true);
    const recognizer = createSpeechRecognizer(
      (transcript) => {
        setIsListening(false);
        handleSend(transcript);
      },
      (error) => {
        setIsListening(false);
        addToast('Speech Error', 'Could not parse speech. Please try typing.', 'warning');
      },
      () => setIsListening(false)
    );

    if (recognizer) {
      recognizer.start();
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-cyan-500 via-teal-400 to-amber-400 text-slate-950 shadow-2xl glow-cyan hover:scale-105 transition-transform flex items-center justify-center gap-2 font-bold text-sm"
        aria-label="RannRakshak AI Companion"
      >
        <Bot className="w-6 h-6 text-slate-950" />
        <span className="hidden sm:inline">{t('aiCompanionTitle')}</span>
      </button>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[520px] rounded-3xl glass-panel border border-cyan-500/40 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="p-4 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-xl">
                🤖
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{t('aiCompanionTitle')}</h4>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>{t('aiCompanionSubtitle')}</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-medium rounded-br-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>

                {/* Explainable AI Section */}
                {msg.reasons && (
                  <div className="mt-1.5 p-2.5 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-[11px] text-cyan-200 max-w-[88%] space-y-1">
                    <div className="font-bold text-cyan-400 uppercase tracking-wider text-[9px] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> {t('whyAmISeeingThis')}
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 opacity-90">
                      {msg.reasons.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Chips */}
          <div className="px-3 py-2 border-t border-slate-800/80 bg-slate-950/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-[10px] text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-all shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <button
              onClick={handleVoiceInput}
              className={`p-2 rounded-xl border transition-all ${
                isListening ? 'bg-rose-500 text-white border-rose-400 animate-pulse' : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-cyan-400'
              }`}
              title="Voice Input"
            >
              <Mic className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend(input)}
              placeholder={t('askPlaceholder')}
              className="flex-1 bg-slate-900 text-xs text-white px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={() => handleSend(input)}
              className="p-2 rounded-xl bg-cyan-500 text-slate-950 hover:brightness-110 font-bold"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};
