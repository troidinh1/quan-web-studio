import { services } from "@/data/site";
import { ArrowUpRight, Check } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="container-page">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Dịch vụ chính
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Giải pháp website theo đúng nhu cầu khách hàng.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:ml-auto">
            Không làm website cho có. Mỗi giao diện được xây theo ngành, mục tiêu
            chuyển đổi và hành vi khách hàng để giúp khách dễ xem, dễ tin và dễ
            liên hệ hơn.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-100 blur-3xl transition group-hover:bg-violet-100" />

              <div className="relative mb-8 flex items-start justify-between gap-5">
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white">
                    0{index + 1}
                  </div>

                  <h3 className="text-2xl font-black text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>

              <div className="relative flex flex-wrap gap-2.5">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-600 shadow-sm"
                  >
                    <Check className="h-4 w-4 text-blue-600" />
                    {feature}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}