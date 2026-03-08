import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Loader2, BarChart2 } from 'lucide-react';

interface AITutorPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

interface Message {
    id: number;
    sender: 'user' | 'ai';
    text: string;
}

const AITutorPanel: React.FC<AITutorPanelProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            sender: 'ai',
            text: "Selamat Datang! I'm your AI Trading Tutor. I can help answer your trading questions or analyze your latest backtest results.",
        },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSendMessage = async (customMessage?: string) => {
        const textToSend = customMessage || inputValue;
        if (!textToSend.trim()) return;

        // Add user message to UI
        setMessages((prev) => [
            ...prev,
            { id: Date.now(), sender: 'user', text: textToSend }
        ]);

        if (!customMessage) {
            setInputValue('');
        }

        setIsLoading(true);

        try {
            const response = await fetch('/api/tutor', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: textToSend,
                    backtestResults: {
                        winLoss: '3 W / 1 L',
                        maxDrawdown: '-3.2%',
                        totalReturn: '+12.4%'
                    }
                })
            });

            const data = await response.json();

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    sender: 'ai',
                    text: data.success ? data.text : "Aiyo, sorry! I couldn't process that right now. Have you set your NEXT_PUBLIC_GEMINI_API_KEY?"
                }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { id: Date.now() + 1, sender: 'ai', text: "Aiseh, something went wrong with my connection. Try again later!" }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnalyzeBacktest = () => {
        handleSendMessage("Can you analyze my latest backtest?");
    };

    if (!isOpen) return null;

    return (
        <div className="w-80 sm:w-96 bg-white shadow-2xl border-l border-gray-200 h-screen flex flex-col z-20">
            {/* Header */}
            <div className="bg-brand-blue text-white p-4 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2">
                    <Bot className="text-brand-green animate-pulse" />
                    <h2 className="font-semibold text-lg tracking-wide">AI Tutor</h2>
                </div>
                <button
                    onClick={onClose}
                    className="text-gray-300 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-blue-50/50 p-3 border-b border-gray-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
                <button
                    onClick={handleAnalyzeBacktest}
                    disabled={isLoading}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-blue-200 rounded-full text-xs font-medium text-brand-blue shadow-sm hover:bg-blue-50 transition-colors disabled:opacity-50 mx-auto"
                >
                    <BarChart2 size={14} /> Analyze Latest Backtest
                </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm text-sm leading-relaxed whitespace-pre-wrap flex flex-col gap-1 ${msg.sender === 'user'
                                    ? 'bg-brand-green text-white rounded-br-none'
                                    : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none'
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm flex items-center gap-2 text-brand-blue">
                            <Loader2 size={16} className="animate-spin text-brand-green" />
                            <span className="text-xs font-medium">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                        placeholder="Ask your tutor..."
                        disabled={isLoading}
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/50 transition-all disabled:opacity-50"
                    />
                    <button
                        onClick={() => handleSendMessage()}
                        disabled={!inputValue.trim() || isLoading}
                        className="p-2 rounded-full bg-brand-blue text-white disabled:opacity-50 hover:bg-brand-blue/90 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue"
                    >
                        <Send size={16} />
                    </button>
                </div>
                <p className="text-[10px] text-gray-400 text-center mt-2">
                    AI may produce inaccurate information.
                </p>
            </div>
        </div>
    );
};

export default AITutorPanel;
