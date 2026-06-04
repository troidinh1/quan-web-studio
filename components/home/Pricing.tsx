import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { pricing, site } from "@/data/home";
import SectionIntro from "./SectionIntro";

export default function Pricing() {
  return (
    <section
      id="services"
      className="section-pricing section-divider relative overflow-hidden py-24"
    >
      <div className="container-page relative">
        <SectionIntro
          eyebrow="// 07. Dịch vụ & bảng giá"
          title="Gói dịch vụ rõ ràng, dễ chọn theo nhu cầu."
          desc="Từ landing page cơ bản đến website có admin. Gói cao hơn sẽ bao gồm gói thấp hơn và bổ sung thêm chức năng nâng cao."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {pricing.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-6 transition duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "border-blue-500 bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 text-white shadow-2xl shadow-blue-500/25"
                  : "border-slate-200 bg-white text-slate-950 shadow-sm hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              }`}
            >
              {plan.popular ? (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_18rem)]" />
              ) : null}

              <div className="relative flex h-full flex-col">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.12em] ${
                      plan.popular
                        ? "bg-white text-blue-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {plan.badge}
                  </span>

                  {plan.popular ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-black text-white">
                      <Sparkles className="h-4 w-4" />
                      Nên chọn
                    </span>
                  ) : null}
                </div>

                <h3 className="text-2xl font-black leading-tight">
                  {plan.name}
                </h3>

                <p
                  className={`mt-3 min-h-[72px] text-sm font-semibold leading-7 ${
                    plan.popular ? "text-blue-50" : "text-slate-600"
                  }`}
                >
                  {plan.desc}
                </p>

                <div className="mt-6">
                  <p
                    className={`text-xs font-black uppercase tracking-[0.2em] ${
                      plan.popular ? "text-blue-100" : "text-blue-600"
                    }`}
                  >
                    Chi phí tham khảo
                  </p>

                  <p className="mt-2 text-4xl font-black tracking-tight">
                    {plan.price}
                  </p>
                </div>

                {plan.includedFrom ? (
                  <div
                    className={`mt-5 rounded-2xl px-4 py-3 text-sm font-black leading-6 ${
                      plan.popular
                        ? "bg-white text-blue-700"
                        : "bg-slate-950 text-white"
                    }`}
                  >
                    {plan.includedFrom}
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-black leading-6 text-blue-700">
                    Phù hợp để bắt đầu nhanh với chi phí thấp
                  </div>
                )}

                <div
                  className={`mt-5 rounded-3xl p-4 ${
                    plan.popular
                      ? "border border-white/15 bg-white/10"
                      : "border border-blue-100 bg-blue-50"
                  }`}
                >
                  <p
                    className={`text-xs font-black uppercase tracking-[0.18em] ${
                      plan.popular ? "text-blue-100" : "text-blue-700"
                    }`}
                  >
                    Phù hợp
                  </p>

                  <p
                    className={`mt-2 text-sm font-semibold leading-6 ${
                      plan.popular ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {plan.target}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <p
                    className={`text-xs font-black uppercase tracking-[0.22em] ${
                      plan.popular ? "text-blue-100" : "text-blue-600"
                    }`}
                  >
                    Bao gồm
                  </p>

                  {plan.includes.slice(0, 6).map((feature) => (
                    <div
                      key={feature}
                      className={`flex gap-3 ${
                        plan.popular ? "text-white" : "text-slate-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          plan.popular ? "text-blue-100" : "text-blue-600"
                        }`}
                      />

                      <span className="text-sm font-bold leading-6">
                        {feature}
                      </span>
                    </div>
                  ))}

                  {plan.includes.length > 6 ? (
                    <Link
                      href={`/services/${plan.slug}`}
                      className={`inline-flex pt-1 text-sm font-black ${
                        plan.popular ? "text-white" : "text-blue-700"
                      }`}
                    >
                      + Xem thêm chức năng trong trang chi tiết
                    </Link>
                  ) : null}
                </div>

                <div className="mt-auto pt-7">
                  <div className="grid gap-3">
                    <Link
                      href={`/services/${plan.slug}`}
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 font-black transition ${
                        plan.popular
                          ? "bg-white text-blue-700 hover:-translate-y-1 hover:bg-blue-50"
                          : "bg-slate-950 text-white hover:-translate-y-1 hover:bg-blue-700"
                      }`}
                    >
                      Xem chi tiết
                      <ArrowRight className="h-5 w-5" />
                    </Link>

                    <a
                      href={site.zaloUrl}
                      target="_blank"
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 font-black transition ${
                        plan.popular
                          ? "border border-white/20 bg-white/10 text-white hover:bg-white/15"
                          : "border border-slate-200 bg-white text-slate-950 hover:border-blue-200 hover:text-blue-600"
                      }`}
                    >
                      <MessageCircle className="h-5 w-5" />
                      Nhắn Zalo tư vấn
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-xl shadow-blue-500/10">
          <div className="grid gap-6 p-6 md:grid-cols-[0.75fr_1.25fr_0.35fr] md:items-center md:p-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">
                Gói tuỳ chỉnh
              </p>

              <h3 className="mt-3 text-2xl font-black leading-tight text-slate-950">
                Cần chức năng riêng cho mô hình của bạn?
              </h3>
            </div>

            <p className="leading-7 text-slate-600">
              Nếu cần thanh toán online, quản lý đơn/phòng, blog, SEO nâng cao,
              nhiều admin hoặc tích hợp dữ liệu riêng, mình sẽ tư vấn và báo giá
              theo nhu cầu thực tế.
            </p>

            <a
              href={site.zaloUrl}
              target="_blank"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-4 font-black text-slate-950 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
            >
              Tư vấn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}