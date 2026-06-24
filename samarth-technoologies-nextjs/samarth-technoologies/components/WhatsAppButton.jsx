import siteConfig from "@/config/site.config";

export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lg transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M16 3C9.1 3 3.5 8.6 3.5 15.5c0 2.4.7 4.7 1.9 6.6L3.6 28l6.1-1.7c1.8 1 3.9 1.5 6.3 1.5 6.9 0 12.5-5.6 12.5-12.5S22.9 3 16 3Zm0 22.7c-2.1 0-4.1-.6-5.8-1.6l-.4-.2-3.5 1 1-3.4-.3-.4a10.2 10.2 0 0 1-1.7-5.6c0-5.7 4.7-10.4 10.4-10.4 5.7 0 10.4 4.7 10.4 10.4 0 5.7-4.6 10.2-10.1 10.2Zm5.7-7.7c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.5-.9-.8-1.4-1.8-1.6-2.1-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.4.1-.6-.1-.2-.7-1.7-.9-2.2-.2-.5-.4-.4-.6-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.2.2 1.9 2.9 4.7 4 2.8 1.1 2.8.7 3.3.7.5 0 1.6-.6 1.9-1.2.2-.6.2-1.1.2-1.2 0-.1-.2-.2-.5-.4Z" />
      </svg>
    </a>
  );
}
