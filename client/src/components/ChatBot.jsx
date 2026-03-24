import { useState, useEffect } from 'react';
import { HiOutlineChat, HiX, HiOutlineSparkles } from 'react-icons/hi';

// Use the direct .hf.space domain to bypass X-Frame-Options blocking
const HF_SPACE_URL = 'https://appaa-banking-chatbot.hf.space';

function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    // Listen for open-chatbot event from Dashboard card
    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener('open-chatbot', handleOpen);
        return () => window.removeEventListener('open-chatbot', handleOpen);
    }, []);

    return (
        <>
            {/* Floating Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="chat-fab"
                    title="Chat with AI Assistant"
                >
                    <div className="chat-fab-inner">
                        <HiOutlineChat size={24} />
                    </div>
                    <span className="chat-fab-label">CHAT</span>
                    <span className="chat-fab-pulse" />
                </button>
            )}

            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Slide-out Drawer */}
            <div className={`chat-drawer ${isOpen ? 'chat-drawer-open' : ''}`}>
                {/* Header */}
                <div className="chat-drawer-header">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                            <HiOutlineSparkles className="text-white" size={18} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-800">BankEasy AI</h3>
                            <p className="text-xs text-primary-500 font-medium">Smart Assistant</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="icon-circle w-8 h-8 text-slate-400 hover:text-slate-600"
                    >
                        <HiX size={16} />
                    </button>
                </div>

                {/* Description Banner */}
                <div className="chat-drawer-banner">
                    <HiOutlineSparkles className="text-primary-500 flex-shrink-0" size={16} />
                    <p className="text-xs text-slate-600">
                        Ask me about checking your balance, transferring money, viewing history, or banking tips!
                    </p>
                </div>

                {/* Iframe */}
                <div className="chat-drawer-body">
                    {isOpen && (
                        <iframe
                            src={`${HF_SPACE_URL}?embed=true`}
                            title="BankEasy AI Assistant"
                            className="w-full h-full border-0 rounded-b-2xl"
                            allow="microphone"
                        />
                    )}
                </div>
            </div>
        </>
    );
}

export default ChatBot;
