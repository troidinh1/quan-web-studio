import { pricingPlans } from "@/data/site";
import { CheckCircle2, Sparkles } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-gradient-to-b from-blue-50 to-white py-24">
      <div className="container-page">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Chi phí tham khảo
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Gói dịch vụ rõ ràng, dễ tư vấn cho khách nhỏ.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:ml-auto">
            Giá thực tế sẽ tùy số trang, chức năng và mức độ nội dung. Khách có
            thể gửi fanpage để được tư vấn gói phù hợp.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`relative overflow-hidden rounded-[2.25rem] border p-7 transition duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "border-blue-500 bg-slate-950 text-white shadow-2xl shadow-blue-500/20"
                  : "border-slate-200 bg-white text-slate-950 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10"
              }`}
            >
              {plan.popular ? (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.45),transparent_20rem)]" />
                  <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-sm font-black text-blue-700">
                    <Sparkles className="h-4 w-4" />
                    Phổ biến
                  </div>
                </>
              ) : null}

              <div className="relative">
                <h3 className="pr-24 text-2xl font-black">{plan.name}</h3>

                <p
                  className={`mt-3 min-h-[56px] leading-7 ${
                    plan.popular ? "text-blue-50" : "text-slate-600"
                  }`}
                >
                  {plan.description}
                </p>

                <p className="mt-8 text-3xl font-black">{plan.price}</p>

                <div className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className={`flex gap-3 ${
                        plan.popular ? "text-white" : "text-slate-600"
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          plan.popular ? "text-blue-200" : "text-blue-600"
                        }`}
                      />
                      <span className="font-bold">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className={`mt-8 flex w-full items-center justify-center rounded-full px-5 py-3.5 font-black transition ${
                    plan.popular
                      ? "bg-white text-blue-700 hover:bg-blue-50"
                      : "bg-slate-950 text-white hover:bg-blue-700"
                  }`}
                >
                  Tư vấn gói này
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}