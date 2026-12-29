import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { buildConciergeChatUrl } from '../../utils/whatsapp';

export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const hideOnMobilePage = pathname.startsWith('/product/') || pathname === '/cart';

  return (
    <a
      href={buildConciergeChatUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kanak Jewels concierge on WhatsApp"
      className={`fixed right-3 bottom-[4.25rem] z-260 h-11 items-center gap-2 rounded-full bg-whatsapp px-3.5 text-sm font-medium text-whatsapp-ink shadow-(--shadow-float) transition-transform duration-150 hover:-translate-y-0.5 hover:bg-whatsapp-hover lg:right-6 lg:bottom-6 lg:inline-flex lg:h-12 lg:px-4 ${
        hideOnMobilePage ? 'hidden lg:inline-flex' : 'inline-flex'
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
