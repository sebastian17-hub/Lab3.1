import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from "react-markdown";
import { MessageSquare, X, Send, Bot, User, Loader, Minimize2, Maximize2, Sparkles } from 'lucide-react';

const N8N_WEBHOOK_URL = 'https://sebatian17-hub.app.n8n.cloud/webhook/b2d4bde4-bb85-41bb-8aa5-f110df1e0563';

function ChatMessage({ message }) {
  const isBot = message.role === 'assistant';
  return (
    <div className={`chat-message ${isBot ? 'chat-message--bot' : 'chat-message--user'}`}>
      <div className="chat-message__avatar">
        {isBot ? <Bot size={16} /> : <User size={16} />}
      </div>
      <div className="chat-message__bubble">
        {message.isLoading ? (
          <div className="chat-typing-dots">
            <span></span><span></span><span></span>
          </div>
        ) : isBot ? (
          <div className="chat-markdown-body">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        ) : (
          <p>{message.content}</p>
        )}
        {!message.isLoading && (
          <span className="chat-message__time">{message.time}</span>
        )}
      </div>
    </div>
  );
}

export default function ChatWidget({ dashboardData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: '¡Hola! Soy tu asistente de IA. ¿En qué puedo ayudarte hoy?',
      time: formatTime(new Date()),
    }
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  function formatTime(date) {
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  async function sendMessage() {
    const text = inputValue.trim();
    if (!text || isLoading) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: text,
      time: formatTime(new Date()),
    };

    const loadingMsg = {
      id: Date.now() + 1,
      role: 'assistant',
      content: '',
      isLoading: true,
      time: formatTime(new Date()),
    };

    setMessages(prev => [...prev, userMsg, loadingMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          sessionId: 'crm-chat-session',
          timestamp: new Date().toISOString(),
          dashboardContext: dashboardData || {},
        }),
      });

      let botReply = 'Lo siento, no pude obtener una respuesta en este momento.';

      if (response.ok) {
        const rawText = await response.text();
        // Try to parse as JSON first; fall back to plain text
        try {
          const data = JSON.parse(rawText);
          botReply =
            data?.output ||
            data?.message ||
            data?.text ||
            data?.response ||
            (typeof data === 'string' ? data : null) ||
            JSON.stringify(data);
        } catch {
          // n8n returned plain text directly
          botReply = rawText.trim() || botReply;
        }
      }

      setMessages(prev =>
        prev.map(m =>
          m.isLoading
            ? { ...m, content: botReply, isLoading: false, time: formatTime(new Date()) }
            : m
        )
      );
    } catch (err) {
      setMessages(prev =>
        prev.map(m =>
          m.isLoading
            ? {
              ...m,
              content: 'Error de conexión. Por favor verifica tu red e inténtalo de nuevo.',
              isLoading: false,
              time: formatTime(new Date()),
            }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function toggleOpen() {
    setIsOpen(prev => !prev);
    setIsMinimized(false);
  }

  function toggleMinimize() {
    setIsMinimized(prev => !prev);
  }

  return (
    <>
      {/* Floating Button */}
      <button
        className={`chat-fab ${isOpen ? 'chat-fab--active' : ''}`}
        onClick={toggleOpen}
        aria-label="Toggle AI Chat"
        id="chat-fab-btn"
      >
        {isOpen ? <X size={24} /> : (
          <>
            <MessageSquare size={24} />
            <span className="chat-fab__pulse"></span>
          </>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`chat-window ${isMinimized ? 'chat-window--minimized' : ''}`} id="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header__left">
              <div className="chat-header__avatar">
                <Sparkles size={16} />
              </div>
              <div>
                <p className="chat-header__name">Asistente IA</p>
                <div className="chat-header__status">
                  <span className="chat-status-dot"></span>
                  <span>En línea</span>
                </div>
              </div>
            </div>
            <div className="chat-header__actions">
              <button
                className="chat-icon-btn"
                onClick={toggleMinimize}
                aria-label={isMinimized ? 'Maximizar chat' : 'Minimizar chat'}
                id="chat-minimize-btn"
              >
                {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
              </button>
              <button
                className="chat-icon-btn"
                onClick={toggleOpen}
                aria-label="Cerrar chat"
                id="chat-close-btn"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          {!isMinimized && (
            <>
              <div className="chat-messages" id="chat-messages-container">
                {messages.map(msg => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="chat-input-area">
                <textarea
                  ref={inputRef}
                  id="chat-input"
                  className="chat-input"
                  placeholder="Escribe tu mensaje..."
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  disabled={isLoading}
                />
                <button
                  className={`chat-send-btn ${(!inputValue.trim() || isLoading) ? 'chat-send-btn--disabled' : ''}`}
                  onClick={sendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  aria-label="Enviar mensaje"
                  id="chat-send-btn"
                >
                  {isLoading ? <Loader size={18} className="chat-spin" /> : <Send size={18} />}
                </button>
              </div>
              <p className="chat-footer-note">Powered by N8N AI Agent</p>
            </>
          )}
        </div>
      )}
    </>
  );
}
