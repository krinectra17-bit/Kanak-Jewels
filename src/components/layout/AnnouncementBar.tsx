import { MessageCircle, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../../data/storeConfig';
import { buildConciergeChatUrl } from '../../utils/whatsapp';

export function AnnouncementBar() {
  return (
    <div className="border-b border-rule bg-beige-deep text-rose-deep">
      <div className="kj-container flex items-center justify-between gap-2 py-1.5 text-xs font-bold leading-snug sm:justify-center sm:gap-3 sm:py-2 sm:text-[13px]">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-champagne-deep sm:inline" aria-hidden="true" />
        <p className="min-w-0 truncate">
          <span className="sm:hidden">WhatsApp concierge · {STORE_CONFIG.whatsappNumberE164}</span>
          <span className="hidden sm:inline">{STORE_CONFIG.announcement}</span>
        </p>
        <a
          href={buildConciergeChatUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-champagne-deep px-2.5 py-0.5 text-[11px] font-bold text-white transition-colors duration-150 hover:bg-rose-deep"
        >
          <MessageCircle className="h-3 w-3" aria-hidden="true" />
          <span>Chat</span>
        </a>
      </div>
    </div>
  );
}