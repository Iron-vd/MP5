import React, { useState, useRef, useEffect } from 'react';
import { Message, User } from '../../types';
import { Send, FileText, Image, Paperclip, CheckCheck, Check, Info } from 'lucide-react';

interface MessageThreadProps {
  messages: Message[];
  onSendMessage: (text: string, type: Message['type'], fileName?: string) => void;
  currentUser: User;
  recipientName: string;
}

export default function MessageThread({ messages, onSendMessage, currentUser, recipientName }: MessageThreadProps) {
  const [inputText, setInputText] = useState('');
  const [fileSim, setFileSim] = useState<{ name: string; type: Message['type'] } | null>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !fileSim) return;

    if (fileSim) {
      onSendMessage('', fileSim.type, fileSim.name);
      setFileSim(null);
    } else {
      onSendMessage(inputText.trim(), 'texte');
      setInputText('');
    }
  };

  const simulateFileAttach = (type: Message['type'], name: string) => {
    setFileSim({ name, type });
  };

  return (
    <div className="flex h-[550px] flex-col rounded-lg border border-[#F3EFE9] bg-[#FAF8F5] overflow-hidden shadow-sm">
      {/* Thread Header Info banner */}
      <div className="bg-[#1B3A6B] px-6 py-4 text-white flex justify-between items-center border-b border-[#C9A84C]">
        <div>
          <h4 className="font-serif text-sm font-semibold tracking-wide">
            Canal de Communication direct : {recipientName}
          </h4>
          <p className="text-[10px] tracking-widest text-[#C9A84C] font-mono select-none">
            STRYCTLY SECURED & CRYPTED
          </p>
        </div>
        <div className="flex items-center space-x-1.5 text-[11px] text-[#FAF8F5]/80 bg-white/10 px-2.5 py-1 rounded">
          <Info className="h-3.5 w-3.5 text-[#C9A84C]" />
          <span>Fichiers chiffrés</span>
        </div>
      </div>

      {/* Messages Feed Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center p-6 space-y-2">
            <p className="text-xs text-gray-400 italic">Aucun message historique dans ce sanctuaire privé.</p>
          </div>
        ) : (
          messages.map((m) => {
            const isMe = m.expediteurId === currentUser.id;
            return (
              <div
                key={m.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 text-xs shadow-xs space-y-1 relative ${
                    isMe
                      ? 'bg-[#1B3A6B] text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                  }`}
                >
                  {/* Message body based on type */}
                  {m.type === 'texte' ? (
                    <p className="leading-relaxed whitespace-pre-line">{m.contenu}</p>
                  ) : (
                    <div className="flex items-center space-x-2 bg-black/5 dark:bg-white/10 p-2 rounded border border-white/5">
                      {m.type === 'image' ? <Image className="h-4 w-4 text-[#C9A84C]" /> : <FileText className="h-4 w-4 text-[#C9A84C]" />}
                      <span className="font-mono truncate max-w-[200px]">{m.fichierNom}</span>
                    </div>
                  )}

                  {/* Metadata & read state tick */}
                  <div className={`flex items-center justify-end space-x-1 text-[9px] ${isMe ? 'text-white/70' : 'text-gray-400'}`}>
                    <span>
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {isMe && (
                      m.lu ? (
                        <CheckCheck className="h-3.5 w-3.5 text-emerald-300" />
                      ) : (
                        <Check className="h-3.5 w-3.5 text-gray-300" />
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={threadEndRef} />
      </div>

      {/* Form attachments simulation drawer if any */}
      {fileSim && (
        <div className="bg-[#1B3A6B]/5 px-6 py-2 flex items-center justify-between text-xs border-t border-gray-100">
          <div className="flex items-center space-x-2 text-[#1B3A6B] font-medium">
            <Paperclip className="h-3.5 w-3.5 text-[#C9A84C]" />
            <span>Document prêt : <strong>{fileSim.name}</strong></span>
          </div>
          <button
            onClick={() => setFileSim(null)}
            className="text-xs text-red-600 hover:underline"
          >
            Annuler
          </button>
        </div>
      )}

      {/* Input panel Form */}
      <form onSubmit={handleSend} className="border-t border-[#F3EFE9] bg-white p-4 flex items-center space-x-3">
        {/* Mock attachments tools */}
        <div className="flex space-x-1.5 border-r border-gray-100 pr-2">
          <button
            type="button"
            title="Joindre un PDF"
            onClick={() => simulateFileAttach('fichier', `Strategie_Holding_v1_${Date.now().toString().slice(-4)}.pdf`)}
            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-[#1B3A6B] transition"
          >
            <FileText className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            title="Joindre une image"
            onClick={() => simulateFileAttach('image', `Capture_Gouvernance_Famille.png`)}
            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-[#1B3A6B] transition"
          >
            <Image className="h-4.5 w-4.5" />
          </button>
        </div>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={!!fileSim}
          placeholder={fileSim ? "Cliquez sur Envoyer pour joindre le fichier..." : "Rédiger une note confidentielle pour Alexandre..."}
          className="flex-1 rounded border border-gray-200 px-4 py-2 text-xs focus:border-[#C9A84C] focus:outline-none focus:ring-1 focus:ring-[#C9A84C]"
        />

        <button
          type="submit"
          className="rounded bg-[#1B3A6B] hover:bg-[#12284C] text-white p-2.5 transition-luxury shrink-0"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
