import { useState } from 'react';
import { MessageCircle, X, Phone } from 'lucide-react';

const teamMembers = [
  {
    name: 'Alex Chen',
    role: 'CEO & Founder',
    status: 'online',
    link: 'https://wa.me/15551234567',
  },
  {
    name: 'Sarah Park',
    role: 'Project Director',
    status: 'online',
    link: 'https://wa.me/15551234568',
  },
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Panel */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 glass-card rounded-2xl p-4 mb-4 animate-fade-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Chat with us</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-ai-text-muted hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {teamMembers.map((member) => (
              <a
                key={member.name}
                href={member.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ai-indigo to-ai-violet flex items-center justify-center">
                    <span className="text-sm font-semibold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-ai-bg ${
                      member.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                    }`}
                  />
                </div>

                <div className="flex-1">
                  <h4 className="text-sm font-medium text-white group-hover:text-ai-indigo transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-xs text-ai-text-muted">{member.role}</p>
                </div>

                <Phone className="w-4 h-4 text-ai-text-muted group-hover:text-ai-indigo transition-colors" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          isOpen
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-[#25D366] hover:bg-[#128C7E] hover:scale-110'
        }`}
        style={{
          boxShadow: isOpen
            ? '0 4px 20px rgba(239, 68, 68, 0.4)'
            : '0 4px 20px rgba(37, 211, 102, 0.4)',
        }}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
      </button>
    </div>
  );
}
