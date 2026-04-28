import { PHONES } from '../config.js';

export default function WhatsAppButton() {
  const number = PHONES[0];
  const msg = encodeURIComponent("Hello! I'd like to know more about Happy Little Leaders preschool.");
  const href = `https://wa.me/91${number}?text=${msg}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-green-500 text-white grid place-items-center shadow-pop hover:bg-green-600 animate-float"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.27c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.13-.61-1.47-.83-2.02-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.97 2.63 1.11 2.81c.13.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.18.16-1.28-.07-.1-.25-.16-.52-.29z"/>
        <path d="M26.6 5.4A14.6 14.6 0 0 0 5.27 24.59L4 30l5.59-1.46A14.6 14.6 0 1 0 26.6 5.4zM16 27.66a11.65 11.65 0 0 1-5.93-1.62l-.42-.25-3.31.87.88-3.23-.27-.43A11.66 11.66 0 1 1 16 27.66z"/>
      </svg>
    </a>
  );
}
