import { ArrowRight, MessageCircle } from "lucide-react";
import { site } from "@/data/home";

export default function FinalCTA() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-blue-500/10 md:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.42),transparent_32rem)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.42),transparent_34rem)]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-200">
                Bắt đầu tư vấn
              </p>

              <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-5xl">
                Gửi fanpage hoặc mô hình kinh doanh, tôi sẽ gợi ý bố cục website phù hợp.
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-50/90">
                Phù hợp cho shop bán hàng, khách sạn, homestay, spa, cafe và
                dịch vụ địa phương muốn có website chuyên nghiệp để gửi khách,
                gắn fanpage hoặc chạy quảng cáo.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700">
                <MessageCircle className="h-7 w-7" />
              </div>

              <h3 className="text-2xl font-black">Liên hệ nhanh qua Zalo</h3>
              <p className="mt-3 leading-7 text-blue-50/90">
                Nhắn “Xem demo website” để nhận tư vấn mẫu giao diện phù hợp.
              </p>

              <a
                href={site.zaloUrl}
                target="_blank"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-black text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Nhắn Zalo {site.phone}
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}