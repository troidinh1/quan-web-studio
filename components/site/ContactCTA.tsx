import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function ContactCTA() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-blue-600 to-violet-600 p-8 text-center shadow-2xl shadow-blue-500/20 md:p-14">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-100">
              Liên hệ tư vấn
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-white md:text-5xl">
              Bạn đang cần một website để khách xem rõ hơn và liên hệ nhanh hơn?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50">
              Gửi fanpage hoặc mô hình kinh doanh của bạn. Quân Web Studio sẽ tư
              vấn bố cục website phù hợp trước khi báo giá.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={siteConfig.zaloUrl}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-black text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                <MessageCircle className="h-5 w-5" />
                Nhắn Zalo {siteConfig.phone}
              </a>

              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-white/10"
              >
                Xem fanpage
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}