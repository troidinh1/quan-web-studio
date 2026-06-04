import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/home";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-3">
      <a
        href={site.zaloUrl}
        target="_blank"
        aria-label="Nhắn Zalo"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xl shadow-blue-500/30 transition hover:-translate-y-1 hover:bg-blue-700"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      <a
        href={`tel:${site.phone.replaceAll(".", "")}`}
        aria-label="Gọi điện"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-500 text-white shadow-2xl shadow-rose-500/30 transition hover:-translate-y-1 hover:bg-rose-600"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}