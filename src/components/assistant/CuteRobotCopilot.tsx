import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  ArrowRight, 
  Volume2, 
  VolumeX,
  Minimize2,
  ExternalLink
} from 'lucide-react';

interface CuteRobotCopilotProps {
  onNavigate?: (path: string) => void;
  onLaunchDemo?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: { label: string; action: () => void }[];
  time: string;
}

export const CuteRobotCopilot: React.FC<CuteRobotCopilotProps> = ({
  onNavigate,
  onLaunchDemo,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollReaction, setScrollReaction] = useState<'idle' | 'down' | 'up'>('idle');
  const [currentSection, setCurrentSection] = useState<'hero' | 'demo' | 'works' | 'process' | 'footer'>('hero');
  const [speechBubbleText, setSpeechBubbleText] = useState('👋 Hello! Need help finding the right software for your business?');
  const [showSpeechBubble, setShowSpeechBubble] = useState(true);
  const [isBlinking, setIsBlinking] = useState(false);
  const [headTilt, setHeadTilt] = useState({ x: 0, y: 0 });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasChromeAI, setHasChromeAI] = useState(false);

  // Check Chrome Gemini Nano built-in AI availability
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).ai?.languageModel) {
      setHasChromeAI(true);
    }
  }, []);

  // Open Brave Search AI Engine query in new tab
  const openBraveAskQuery = (query: string) => {
    const encoded = encodeURIComponent(query);
    window.open(`https://search.brave.com/ask?q=${encoded}&source=web`, '_blank', 'noopener,noreferrer');
  };

  // Chat State
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: '👋 Hello! I am **Siggy**, S TOM\'S free business assistant.\n\nWe are not here just to sell software — we are here to help **simplify your business accounting and factory floor operations**.\n\n💼 **What type of business do you run?** Choose an option below or ask any question:',
      actions: [
        { label: '🏭 Textile Weaving Mill / Factory Floor', action: () => handleSendPrompt('Tell me about Textile Weaving Mill & Factory Floor features') },
        { label: '🏪 Retail Mart / Supermarket / Store', action: () => handleSendPrompt('Tell me about Retail Mart & Barcode Billing') },
        { label: '📦 Wholesale Trading & Distribution', action: () => handleSendPrompt('Tell me about Wholesale Trading & Brokerage') },
        { label: '🏢 Multiple Sister Companies (Sync Pool)', action: () => handleSendPrompt('How does Selective Multi-Company Sync work?') },
        { label: '🦁 Ask Brave AI Engine', action: () => openBraveAskQuery('What is STOMS Signatures Bill V1 software and how does it help my business?') },
      ],
      time: 'Just now',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Synthesize cute sci-fi blip sound using Web Audio API
  const playSciFiBlip = (freq = 620, type: OscillatorType = 'sine') => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch {
      // Audio not permitted or supported
    }
  };

  // Blinking Eye Interval
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 220);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  // Scroll Reaction & Section Tracking
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (delta > 4) {
        setScrollReaction('down');
        setHeadTilt({ x: 3, y: 5 });
      } else if (delta < -4) {
        setScrollReaction('up');
        setHeadTilt({ x: -2, y: -5 });
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setScrollReaction('idle');
        setHeadTilt({ x: 0, y: 0 });
      }, 250);

      lastScrollY = currentScrollY;

      // Detect current section and set proactive speech bubble
      const scrollPos = window.scrollY + window.innerHeight * 0.45;
      const demoEl = document.getElementById('demo-portal');
      const worksEl = document.getElementById('works');
      const processEl = document.getElementById('process');
      const footerEl = document.getElementById('contact');

      if (footerEl && scrollPos >= footerEl.offsetTop) {
        if (currentSection !== 'footer') {
          setCurrentSection('footer');
          setSpeechBubbleText('🚀 Need help choosing the best plan? Click me to chat!');
          setShowSpeechBubble(true);
        }
      } else if (processEl && scrollPos >= processEl.offsetTop) {
        if (currentSection !== 'process') {
          setCurrentSection('process');
          setSpeechBubbleText('⚙️ Built with C# .NET 8 & SQLite offline architecture!');
          setShowSpeechBubble(true);
        }
      } else if (worksEl && scrollPos >= worksEl.offsetTop) {
        if (currentSection !== 'works') {
          setCurrentSection('works');
          setSpeechBubbleText('🏭 Weaving Mill Loom monitoring & Taka roll cutter live!');
          setShowSpeechBubble(true);
        }
      } else if (demoEl && scrollPos >= demoEl.offsetTop) {
        if (currentSection !== 'demo') {
          setCurrentSection('demo');
          setSpeechBubbleText('⚡ Try our 0ms desktop simulator in your browser!');
          setShowSpeechBubble(true);
        }
      } else {
        if (currentSection !== 'hero') {
          setCurrentSection('hero');
          setSpeechBubbleText('👋 Welcome! Click me to see how SBV1 fits your business.');
          setShowSpeechBubble(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [currentSection]);

  // Handle Quick Question Prompt or Free-Form Query
  const handleSendPrompt = async (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      time: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    playSciFiBlip(750);

    const query = text.toLowerCase();
    let botResponse = '';
    let actions: { label: string; action: () => void }[] = [];

    // 1. TEXTILE WEAVING MILL & FACTORY FLOOR ADVICE
    if (query.includes('textile') || query.includes('weaving') || query.includes('loom') || query.includes('taka') || query.includes('karkhana') || query.includes('factory') || query.includes('mill') || query.includes('kapad')) {
      botResponse = `🏭 **Signatures Bill is 100% Built for Your Textile Weaving Mill & Factory Floor!**

We engineered this engine around real factory floor workflows:
• **Live Loom Monitoring Grid:** View live status (Running, Idle, Stopped, Maintenance) for Waterjet, Airjet, Rapier, or Sulzer looms on one screen.
• **Warp Beam Register:** Track Beam Inward, Supplier Lot, Total Ends, and automated beam-runout meter forecasts.
• **Taka Production & Roll Cutter:** Cut Taka rolls from looms in 1 click. Auto Lot No + Taka No, actual meters, and average density weight (g/m) calculate instantly.
• **Floor-to-Sales Taka Roll Picker:** Select ready floor rolls directly while creating bills — lot numbers and meters populate automatically without retyping, and floor stock updates the moment it sells!
• **Multilingual Floor Guide:** Step-by-step operator guidance in English & regional languages + Practice Demo Sandbox.

💡 **Zero Risk Guarantee:** Enjoy a full 35-day free trial with no credit card required. Your business data stays 100% safe on your own computer!`;
      actions = [
        { label: '📥 Download Windows Installer (Free)', action: () => onNavigate?.('/download') },
        { label: '🚀 Test Interactive Simulator', action: () => onLaunchDemo?.() },
        { label: '🦁 Ask Brave AI about Textile Mill', action: () => openBraveAskQuery('How does STOMS Signatures Bill help Textile Weaving Mills in Surat?') },
      ];
    }
    // 2. RETAIL STORES & MART
    else if (query.includes('retail') || query.includes('kirana') || query.includes('store') || query.includes('mart') || query.includes('supermarket') || query.includes('counter')) {
      botResponse = `🏪 **For Retail Stores & Supermarkets:**

Built to eliminate counter queues and rush-hour delays:
• **3-Second Counter Billing:** Full keyboard shortcuts (Ctrl+P for party picker, Ctrl+N for quick new item creation).
• **Barcode Scanner Support:** Works plug-and-play with any handheld USB or wireless barcode scanner.
• **Thermal Receipt Printing:** Instant 0-second auto-cut prints on 80mm and 58mm thermal printers.
• **100% Offline SQLite:** Even if your internet goes down, billing never stops for a single second!

💡 **Zero Risk:** Full 35-day unrestricted free trial included.`;
      actions = [
        { label: '📥 Download Windows Installer', action: () => onNavigate?.('/download') },
        { label: '🚀 Test In-Browser Simulator', action: () => onLaunchDemo?.() },
      ];
    }
    // 3. WHOLESALE & DISTRIBUTION
    else if (query.includes('wholesale') || query.includes('trading') || query.includes('broker') || query.includes('distribution') || query.includes('trader')) {
      botResponse = `📦 **For Wholesale Traders & Distributors:**

• **Broker Management:** Assign brokers and calculate per-item brokerage commissions automatically.
• **Statutory BOS E-Way Bill Engine:** Generate official NIC JSON payloads in 1 click and process batch dispatches.
• **Universal Excel Bulk Import:** Import up to 1,500 parties and products from Excel in under a minute.
• **Outstanding Balances & Ledgers:** Track payment terms, due dates, and send WhatsApp payment reminders.

💡 **Zero Risk:** Start with 35 days of unrestricted free access.`;
      actions = [
        { label: '📥 Download Windows Installer', action: () => onNavigate?.('/download') },
        { label: '🚚 Explore E-Way Bill & Dispatch', action: () => onNavigate?.('/product') },
      ];
    }
    // 4. MULTI-COMPANY SISTER CONCERNS
    else if (query.includes('multi') || query.includes('company') || query.includes('sync') || query.includes('branch') || query.includes('sister') || query.includes('firm')) {
      botResponse = `🏢 **For Multiple Sister Companies / Firms:**

A major relief when managing multiple businesses:
• **Selective Master Sync Pool:** Choose only the specific companies (e.g., 3 out of 5 firms) that should share products and party ledgers — all other firms stay 100% private and isolated!
• **Zero Data Leakage:** Invoices, stock quantities, and bank ledgers stay 100% separated in each company's own SQLite database.
• **Instant 0ms Switcher:** Switch between firms instantly from the top dropdown without restarting the app.

💡 **Zero Risk:** Full 35-day unrestricted free trial included.`;
      actions = [
        { label: '📥 Download Windows Installer', action: () => onNavigate?.('/download') },
        { label: '🏢 Explore Multi-Company Architecture', action: () => onNavigate?.('/product') },
      ];
    }
    // 5. PRICING & TRUST
    else if (query.includes('pricing') || query.includes('price') || query.includes('cost') || query.includes('free') || query.includes('trial')) {
      botResponse = `💰 **Honest & Transparent Pricing (Built to deliver real value, not hidden fees):**

• **35 Days Full Free Trial:** Every feature runs with zero restrictions for 35 days. No credit card or payment info required!
• **SBV1 ERP STOMS (Annual Offer — 21% OFF):** ₹3,299 / year (Regular ₹4,188/yr or ₹349/month). Includes local SQLite, updates & same-day support.
• **PRO Billing + GST API Bundle:** ₹399 / month (or ₹3,999 / year) with 30 Gov GSTIN Auto-Fills/month.

Try it comfortably for 35 days first — only purchase a license once it proves it saves your time and money!`;
      actions = [
        { label: '📥 Download Windows Installer (Free)', action: () => onNavigate?.('/download') },
        { label: 'View Pricing Table', action: () => onNavigate?.('/pricing') },
      ];
    }
    // 6. E-WAY BILL
    else if (query.includes('eway') || query.includes('e-way') || query.includes('transport') || query.includes('dispatch')) {
      botResponse = `🚚 **BOS Statutory E-Way Bill Engine (v2.2.7):**

Generate statutory E-Way bills compliant with Government GST Rule 138:
• 1-Click official NIC JSON payload export.
• Embedded WebView2 portal automation with captcha assistance.
• Cryptographic SHA-256 PDF vault storage.
• Multi-invoice batch dispatch directly from Sales register.`;
      actions = [
        { label: '📥 Download Windows Installer v2.2.7', action: () => onNavigate?.('/download') },
        { label: 'Explore E-Way Features', action: () => onNavigate?.('/product') },
      ];
    }
    // 7. THERMAL BILLING
    else if (query.includes('thermal') || query.includes('print')) {
      botResponse = `🖨️ **Thermal Receipt Printing:**

Supports all standard 80mm (3-inch) and 58mm (2-inch) ESC/POS USB, Bluetooth, and LAN thermal printers with instant 0-second auto-cut receipt printing and crisp regional font rendering!`;
      actions = [
        { label: '🚀 Test in Simulator', action: () => onLaunchDemo?.() },
        { label: '📥 Download Windows Installer', action: () => onNavigate?.('/download') },
      ];
    }
    // 8. FREE-FORM / CUSTOM QUERY: ATTEMPT CHROME BUILT-IN AI (GEMINI NANO)
    else {
      let usedChromeAI = false;
      if (typeof window !== 'undefined' && (window as any).ai?.languageModel) {
        try {
          const session = await (window as any).ai.languageModel.create({
            systemPrompt: "You are Siggy, a warm, honest, and humble business helper for S TOM'S Signatures Light Bill ERP (SBV1 v2.2.7). The software is 100% offline desktop billing ERP with Textile Weaving Mill Looms & Taka Cutter, Selective Multi-Company Sync, BOS E-Way Bill, and 80mm thermal receipts. We offer a 35-day unrestricted free trial with zero credit card needed. Keep answers concise, helpful, and never pushy."
          });
          const nanoReply = await session.prompt(text);
          if (nanoReply && nanoReply.trim()) {
            botResponse = `🤖 **Chrome Gemini Nano (On-Device AI):**\n\n${nanoReply}`;
            usedChromeAI = true;
          }
        } catch {
          usedChromeAI = false;
        }
      }

      if (!usedChromeAI) {
        botResponse = `✨ **I am here to help!**

S TOM'S Signatures Bill ERP (v2.2.7) is tailored for every commercial workflow:
• **Textile Weaving Mill:** Looms, Beam register, Taka roll cutter & Sales picker.
• **Retail & Supermarkets:** Barcode scanner, 3-second counter billing & 80mm thermal print.
• **Wholesale:** Brokerage, Statutory E-Way bill & Excel bulk import.
• **Multi-Firm:** Selective company sync pool (100% air-gapped stock & ledgers).

You can also ask **Brave AI** directly about our software anytime!`;
      }

      actions = [
        { label: '🦁 Ask Brave AI Engine', action: () => openBraveAskQuery(`What is STOMS Signatures Bill V1 and: ${text}`) },
        { label: '🚀 Test Interactive Demo', action: () => onLaunchDemo?.() },
        { label: '📥 Download Windows Installer', action: () => onNavigate?.('/download') },
      ];
    }

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponse,
        actions,
        time: 'Just now',
      },
    ]);
    playSciFiBlip(920);
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText;
    setInputText('');
    handleSendPrompt(text);
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. FLOATING CUTE 3D ROBOT MASCOT & AI COPILOT DOCK (Covers Watermark) */}
      {/* ========================================================================= */}
      <div 
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-auto select-none"
      >
        {/* Contextual Speech Bubble (Reacts to Scroll & Sections) */}
        {showSpeechBubble && !isOpen && (
          <div 
            className="mb-2 mr-1 sm:mr-2 max-w-[220px] sm:max-w-[290px] tk-popover border border-amber-500/45 rounded-2xl p-2.5 sm:p-3 shadow-[0_10px_30px_rgba(0,0,0,0.35),0_0_15px_rgba(245,158,11,0.18)] text-xs tk-text animate-in fade-in slide-in-from-bottom-2 duration-300 relative"
          >
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowSpeechBubble(false);
              }}
              aria-label="Close Siggy tip"
              className="absolute top-1.5 right-1.5 p-0.5 tk-muted hover:tk-text rounded-full transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>

            <div className="flex items-start gap-2 pr-3">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0 mt-1" aria-hidden="true" />
              <p className="font-grotesk font-medium leading-snug">
                {speechBubbleText}
              </p>
            </div>

            {/* Bubble Tail */}
            <div className="absolute -bottom-1.5 right-8 sm:right-12 w-3 h-3 tk-surface border-r border-b border-t-0 border-l-0 border-amber-500/45 rotate-45" />
          </div>
        )}

        {/* The Capsule AI Copilot Dock: Compact on mobile, full width on desktop */}
        <div 
          onClick={() => {
            playSciFiBlip(isOpen ? 440 : 880);
            setIsOpen(!isOpen);
            setShowSpeechBubble(false);
          }}
          className="group relative cursor-pointer flex items-center gap-2 sm:gap-3.5 p-2 sm:pl-3.5 sm:pr-6 sm:py-2.5 rounded-full tk-popover border border-amber-500/50 shadow-[0_15px_45px_rgba(0,0,0,0.35),0_0_30px_rgba(245,158,11,0.2)] hover:border-amber-400 hover:shadow-[0_15px_50px_rgba(0,0,0,0.45),0_0_40px_rgba(245,158,11,0.35)] transition-all duration-300"
          title="Signatures AI Copilot & Business Advisor"
        >
          {/* Ambient Levitation Under-Shield */}
          <div className="theme-ambient-amber-glow absolute -inset-4 rounded-full bg-black/95 blur-md pointer-events-none -z-10" />

          {/* Cute Robot Mini Avatar */}
          <div className="relative flex flex-col items-center">
            {/* Holographic Spinning Antenna Beacon */}
            <div className="relative flex flex-col items-center -mb-1 z-10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r from-amber-400 to-yellow-300 shadow-[0_0_8px_#f59e0b]" />
              </span>
              <div className="w-0.5 h-1.5 bg-gradient-to-b from-amber-400 to-neutral-700" />
            </div>

            {/* Robot Head Body */}
            <div 
              className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl p-0.5 bg-gradient-to-br from-amber-400/50 via-neutral-800 to-[#120f0b] border border-amber-500/60 shadow-md transition-transform duration-200"
              style={{
                transform: `translate(${headTilt.x}px, ${headTilt.y}px)`,
              }}
            >
              <div className="theme-preserve-dark relative w-full h-full rounded-[14px] bg-gradient-to-b from-[#1c1813] to-[#0c0a08] flex flex-col items-center justify-center p-1 overflow-hidden border border-amber-500/20">
                {/* Ear Pods */}
                <div className="absolute -left-0.5 w-1 h-3 rounded-full bg-amber-500/60 shadow-[0_0_6px_#f59e0b]" />
                <div className="absolute -right-0.5 w-1 h-3 rounded-full bg-amber-500/60 shadow-[0_0_6px_#f59e0b]" />

                {/* Visor Screen */}
                <div className="relative w-full h-5 sm:h-6 rounded-lg bg-black/95 border border-amber-500/30 flex items-center justify-center gap-1.5 px-1 shadow-inner overflow-hidden">
                  {/* Left Eye */}
                  <div 
                    className={`rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 shadow-[0_0_10px_#f59e0b] transition-all duration-150 ${
                      isBlinking 
                        ? 'h-0.5 w-2 sm:w-2.5 my-1 bg-amber-300' 
                        : scrollReaction === 'down' 
                          ? 'w-2 sm:w-2.5 h-2 sm:h-2.5 translate-y-0.5' 
                          : scrollReaction === 'up'
                            ? 'w-2 sm:w-2.5 h-2 sm:h-2.5 -translate-y-0.5'
                            : 'w-2 sm:w-2.5 h-2 sm:h-2.5'
                    }`}
                  />
                  {/* Right Eye */}
                  <div 
                    className={`rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 shadow-[0_0_10px_#f59e0b] transition-all duration-150 ${
                      isBlinking 
                        ? 'h-0.5 w-2 sm:w-2.5 my-1 bg-amber-300' 
                        : scrollReaction === 'down' 
                          ? 'w-2 sm:w-2.5 h-2 sm:h-2.5 translate-y-0.5' 
                          : scrollReaction === 'up'
                            ? 'w-2 sm:w-2.5 h-2 sm:h-2.5 -translate-y-0.5'
                            : 'w-2 sm:w-2.5 h-2 sm:h-2.5'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Text Info Inside Capsule Dock */}
          <div className="hidden sm:flex flex-col pr-1">
            <div className="flex items-center gap-2">
              <span className="font-grotesk font-bold text-xs tk-text tracking-wide group-hover:tk-amber transition-colors">
                Siggy Advisor
              </span>
              <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-full tk-badge-amber">
                AI
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono tk-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>Ask anything // Free Help</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. INTERACTIVE COPILOT CHAT MODAL DRAWER */}
      {/* ========================================================================= */}
      {isOpen && (
        <div 
          className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-28 z-50 w-auto sm:w-[410px] max-w-[410px] h-[520px] sm:h-[560px] max-h-[82vh] rounded-3xl tk-popover border border-amber-500/45 shadow-[0_25px_80px_rgba(0,0,0,0.45),0_0_40px_rgba(245,158,11,0.2)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 select-none font-grotesk tk-text"
        >
          {/* Header */}
          <div className="p-3.5 border-b border-[var(--border-subtle)] tk-pill flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Cute Robot Icon Avatar Box */}
              <div className="w-8 h-8 rounded-xl tk-btn-gold flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.4)]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm tk-text">Siggy Business Helper</span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded tk-badge-amber">v2.2.7</span>
                </div>
                <p className="text-[11px] font-mono tk-green flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                  <span>{hasChromeAI ? 'CHROME GEMINI NANO ACTIVE' : '100% FREE BUSINESS ADVISOR'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Quick Brave Search AI Launcher */}
              <button
                onClick={() => openBraveAskQuery('What is S TOMS Signatures Bill V1 software?')}
                className="p-1.5 rounded-lg tk-badge-amber hover:brightness-110 transition-colors cursor-pointer text-[11px] font-mono flex items-center gap-1"
                title="Ask Brave Search AI about STOMS"
              >
                <span>🦁 Brave Ask</span>
                <ExternalLink className="w-3 h-3" />
              </button>

              <button 
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  soundEnabled 
                    ? 'tk-badge-amber' 
                    : 'border-[var(--border-subtle)] tk-muted hover:tk-text tk-pill'
                }`}
                title={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
                aria-label={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg border border-[var(--border-subtle)] tk-muted hover:tk-text tk-pill transition-colors cursor-pointer"
                title="Minimize Helper"
                aria-label="Minimize Helper"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-4 text-xs">
            {messages.map((m) => (
              <div 
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'} space-y-1.5`}
              >
                <div 
                  className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed text-[13px] ${
                    m.sender === 'user'
                      ? 'tk-btn-gold rounded-br-none shadow-[0_4px_15px_rgba(245,158,11,0.3)]'
                      : 'tk-pill border border-[var(--border-subtle)] tk-text rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>

                {/* Interactive Action Buttons if bot message has any */}
                {m.actions && m.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {m.actions.map((act, i) => (
                      <button
                        key={i}
                        onClick={act.action}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full tk-badge-amber hover:brightness-110 text-[11px] font-semibold transition-all cursor-pointer shadow-sm"
                      >
                        <span>{act.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[11px] font-mono tk-muted px-1">{m.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Business Selector Chips */}
          <div className="px-3 py-2 border-t border-[var(--border-subtle)] tk-pill flex flex-wrap gap-1.5">
            <button 
              onClick={() => handleSendPrompt('Tell me about Textile Weaving Mill & Factory Floor features')}
              className="shrink-0 px-2.5 py-1 rounded-full tk-surface hover:border-amber-500/50 tk-text-2 border border-[var(--border-subtle)] text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>🏭 Textile Mill</span>
            </button>
            <button 
              onClick={() => handleSendPrompt('Tell me about Retail Mart & Barcode Billing')}
              className="shrink-0 px-2.5 py-1 rounded-full tk-surface hover:border-amber-500/50 tk-text-2 border border-[var(--border-subtle)] text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>🏪 Retail / Store</span>
            </button>
            <button 
              onClick={() => handleSendPrompt('Tell me about Wholesale Trading & Brokerage')}
              className="shrink-0 px-2.5 py-1 rounded-full tk-surface hover:border-amber-500/50 tk-text-2 border border-[var(--border-subtle)] text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>📦 Wholesale</span>
            </button>
            <button 
              onClick={() => handleSendPrompt('How does Selective Multi-Company Sync work?')}
              className="shrink-0 px-2.5 py-1 rounded-full tk-surface hover:border-amber-500/50 tk-text-2 border border-[var(--border-subtle)] text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>🏢 Multi-Firm</span>
            </button>
            <button 
              onClick={() => openBraveAskQuery('What features are included in Signatures Bill v2.2.7 ERP?')}
              className="shrink-0 px-2.5 py-1 rounded-full tk-badge-amber text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>🦁 Ask Brave</span>
            </button>
          </div>

          {/* Input Footer */}
          <form 
            onSubmit={handleUserSubmit}
            className="p-3 border-t border-[var(--border-subtle)] tk-surface flex items-center gap-2"
          >
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about how SBV1 helps your business..."
              className="flex-1 tk-pill border border-[var(--border-strong)] focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs tk-text outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl tk-btn-gold disabled:opacity-40 flex items-center justify-center font-bold transition-all cursor-pointer shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
