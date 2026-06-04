import { CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { pricing, site } from "@/data/home";
import SectionIntro from "./SectionIntro";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white py-24"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="container-page relative">
        <SectionIntro
          eyebrow="Bảng giá tham khảo"
          title="Gói dịch vụ rõ ràng, dễ chọn theo nhu cầu kinh doanh."
          desc="Chi phí thực tế sẽ phụ thuộc vào số trang, chức năng, nội dung và mức độ hoàn thiện. Khách có thể gửi fanpage để được tư vấn gói phù hợp trước khi chốt."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {pricing.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex min-h-full flex-col overflow-hidden rounded-[2.25rem] border p-7 transition duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "border-blue-500 bg-slate-950 text-white shadow-2xl shadow-blue-500/25"
                  : "border-slate-200 bg-white text-slate-950 shadow-sm hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              }`}
            >
              {plan.popular ? (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.5),transparent_18rem)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.36),transparent_18rem)]" />

                  <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-sm font-black text-blue-700 shadow-lg">
                    <Sparkles className="h-4 w-4" />
                    Phổ biến
                  </div>
                </>
              ) : null}

              <div className="relative flex h-full flex-col">
                <div className="mb-7">
                  <h3 className="pr-24 text-2xl font-black leading-tight">
                    {plan.name}
                  </h3>

                  <p
                    className={`mt-4 min-h-[84px] text-base leading-7 ${
                      plan.popular ? "text-blue-50/90" : "text-slate-600"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <div className="mt-7">
                    <p
                      className={`text-sm font-black uppercase tracking-[0.18em] ${
                        plan.popular ? "text-blue-200" : "text-blue-600"
                      }`}
                    >
                      Chi phí
                    </p>

                    <p className="mt-2 text-4xl font-black tracking-tight">
                      {plan.price}
                    </p>
                  </div>
                </div>

                <div
                  className={`mb-7 rounded-3xl p-5 ${
                    plan.popular
                      ? "border border-white/10 bg-white/10"
                      : "border border-blue-100 bg-blue-50"
                  }`}
                >
                  <p
                    className={`text-sm font-black uppercase tracking-[0.18em] ${
                      plan.popular ? "text-blue-100" : "text-blue-700"
                    }`}
                  >
                    Phù hợp với
                  </p>

                  <p
                    className={`mt-2 leading-7 ${
                      plan.popular ? "text-white" : "text-slate-700"
                    }`}
                  >
                    {getTargetCustomer(plan.name)}
                  </p>
                </div>

                <div className="space-y-3">
                  <p
                    className={`mb-4 text-sm font-black uppercase tracking-[0.18em] ${
                      plan.popular ? "text-blue-200" : "text-blue-600"
                    }`}
                  >
                    Bao gồm
                  </p>

                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className={`flex gap-3 ${
                        plan.popular ? "text-white" : "text-slate-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          plan.popular ? "text-blue-200" : "text-blue-600"
                        }`}
                      />
                      <span className="font-bold leading-6">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-8">
                  <a
                    href={site.zaloUrl}
                    target="_blank"
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 font-black transition ${
                      plan.popular
                        ? "bg-white text-blue-700 hover:-translate-y-1 hover:bg-blue-50"
                        : "bg-slate-950 text-white hover:-translate-y-1 hover:bg-blue-700"
                    }`}
                  >
                    <MessageCircle className="h-5 w-5" />
                    Tư vấn gói này
                  </a>

                  <p
                    className={`mt-4 text-center text-sm font-semibold ${
                      plan.popular ? "text-blue-100/80" : "text-slate-500"
                    }`}
                  >
                    Gửi fanpage để được tư vấn chính xác hơn.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-600">
                Gói tuỳ chỉnh
              </p>
              <h3 className="mt-3 text-2xl font-black text-slate-950">
                Cần chức năng riêng cho mô hình của bạn?
              </h3>
            </div>

            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl leading-7 text-slate-600">
                Nếu cần admin nâng cao, nhiều trang, blog, SEO chuyên sâu, thanh
                toán online, quản lý đơn/phòng hoặc tích hợp database riêng, mình
                sẽ tư vấn và báo giá theo nhu cầu thực tế.
              </p>

              <a
                href={site.zaloUrl}
                target="_blank"
                className="btn-secondary shrink-0"
              >
                Nhắn Zalo tư vấn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getTargetCustomer(planName: string) {
  if (planName.includes("Cơ Bản")) {
    return "Cá nhân, shop nhỏ, dịch vụ đơn giản hoặc người mới cần một trang giới thiệu đẹp để gửi khách.";
  }

  if (planName.includes("Tiêu Chuẩn")) {
    return "Shop bán hàng, khách sạn, homestay, spa, cafe hoặc dịch vụ địa phương cần website chỉn chu để chốt khách.";
  }

  return "Khách cần tự quản lý sản phẩm, phòng, đơn hàng, dự án, feedback hoặc lead khách hàng qua trang admin riêng.";
}