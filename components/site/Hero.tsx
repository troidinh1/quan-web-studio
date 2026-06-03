import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  LayoutDashboard,
  MessageCircle,
  MousePointerClick,
  Sparkles,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const trustItems = [
  "Demo theo ngành thật",
  "Tối ưu khách dễ liên hệ",
  "Có thể mở rộng admin",
  "Phù hợp shop, hotel, homestay",
];

const mockupCards = [
  {
    title: "Website bán hàng",
    desc: "Sản phẩm, bảng giá, form đặt hàng.",
  },
  {
    title: "Hotel / Homestay",
    desc: "Phòng, giá, bản đồ, Zalo.",
  },
  {
    title: "Landing Page Ads",
    desc: "CTA rõ để chạy quảng cáo.",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-white">
      <div className="absolute inset-0 hero-grid opacity-80" />
      <div className="absolute left-0 top-0 -z-10 h-[520px] w-[520px] rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute right-0 top-12 -z-10 h-[520px] w-[520px] rounded-full bg-violet-200/40 blur-3xl" />

      <div className="container-page relative grid min-h-[calc(100vh-80px)] items-center gap-14 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-black text-blue-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            Portfolio chính thức của Quân Web Studio
          </div>

          <h1 className="text-[3rem] font-black leading-[1.02] tracking-[-0.05em] text-slate-950 md:text-[4.8rem]">
            Thiết kế website giúp{" "}
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 bg-clip-text text-transparent">
              khách tin và liên hệ nhanh hơn.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            Xây dựng website / landing page cho shop, khách sạn, homestay, cafe,
            spa và dịch vụ địa phương. Giao diện đẹp, nội dung rõ, có Zalo,
            Google Map, form đặt hàng / đặt phòng và có thể nâng cấp admin.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#real-projects" className="btn-primary">
              Xem portfolio
              <ArrowRight className="h-5 w-5" />
            </a>

            <a href={siteConfig.zaloUrl} target="_blank" className="btn-secondary">
              <MessageCircle className="h-5 w-5" />
              Tư vấn miễn phí
            </a>
          </div>

          <div className="mt-9 grid max-w-2xl gap-3 sm:grid-cols-2">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <p className="text-sm font-black text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-12 z-10 hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-500/10 md:block">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-black text-slate-950">Demo trước</p>
                <p className="text-xs font-bold text-slate-500">
                  Theo ngành thật
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 left-10 z-10 hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-violet-500/10 md:block">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <MousePointerClick className="h-5 w-5" />
            </div>
            <p className="text-sm font-bold text-slate-500">Khách gửi nhu cầu</p>
            <p className="mt-1 text-2xl font-black text-slate-950">Form Lead</p>
          </div>

          <div className="relative rounded-[2.5rem] border border-slate-200 bg-white/75 p-4 shadow-[0_30px_100px_rgba(15,23,42,0.13)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <div className="rounded-full bg-white px-4 py-1.5 text-xs font-black text-slate-500 shadow-sm">
                  quanweb.studio
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6">
                <div className="rounded-[1.6rem] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/20">
                  <div className="mb-4 flex items-center gap-2">
                    <LayoutDashboard className="h-5 w-5 text-blue-300" />
                    <p className="text-sm font-black text-blue-200">
                      Web Studio System
                    </p>
                  </div>

                  <h3 className="max-w-md text-3xl font-black leading-tight">
                    Landing page bán hàng & đặt phòng chuyên nghiệp
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Zalo", "Google Map", "Booking", "Admin"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {mockupCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
                    >
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <Zap className="h-7 w-7" />
                      </div>

                      <p className="font-black leading-tight text-slate-950">
                        {card.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 p-6 text-white shadow-xl shadow-blue-500/20">
                  <p className="text-sm font-bold text-blue-100">CTA chính</p>
                  <p className="mt-2 text-2xl font-black leading-tight">
                    Nhắn Zalo để xem demo phù hợp
                  </p>
                  <div className="mt-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-black text-blue-700">
                    {siteConfig.phone}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-10 -bottom-8 -z-10 h-16 rounded-full bg-blue-500/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}