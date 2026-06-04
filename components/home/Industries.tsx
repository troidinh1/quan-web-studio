import {
  ArrowRight,
  Building2,
  Coffee,
  Hotel,
  Scissors,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { industries } from "@/data/home";

const iconMap = {
  ShoppingBag,
  Hotel,
  Building2,
  Coffee,
  Scissors,
  Wrench,
};

export default function Industries() {
  return (
   <section
  id="solutions"
  className="section-solutions section-divider relative overflow-hidden py-24"
>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute left-[-160px] bottom-10 h-[420px] w-[420px] rounded-full bg-sky-200/25 blur-3xl" />
      <div className="absolute right-[-160px] top-20 h-[420px] w-[420px] rounded-full bg-blue-200/25 blur-3xl" />

      <div className="container-page relative">
        <div className="mb-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              // 04. Ngành phù hợp
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
              Thiết kế website cho
              <br />
              những mô hình
              <br />
              <span className="text-blue-600">cần chốt khách nhanh.</span>
            </h2>
          </div>

          <div className="rounded-[2rem] border border-blue-100 bg-blue-50 p-6">
            <p className="text-lg leading-8 text-slate-700">
              Mỗi ngành có hành vi khách hàng khác nhau. Shop cần xem sản phẩm,
              khách sạn cần xem phòng, spa cần xem dịch vụ và giá. Vì vậy bố cục
              website cũng phải khác nhau.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];

            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-sky-400 opacity-0 transition group-hover:opacity-100" />

                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <h3 className="text-xl font-black text-slate-950">
                        {item.title}
                      </h3>

                      <span className="text-sm font-black text-slate-300">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="leading-7 text-slate-600">{item.desc}</p>

                    <a
                      href="#services"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-black text-blue-700 transition hover:gap-3"
                    >
                      Xem gói phù hợp
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[2.25rem] border border-slate-200 bg-[linear-gradient(135deg,#eff7ff_0%,#ffffff_55%,#eef6ff_100%)] p-7 shadow-sm md:p-9">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
                Chưa có ngành của bạn?
              </p>
              <h3 className="mt-3 text-3xl font-black text-slate-950">
                Vẫn có thể dựng demo theo thông tin thật.
              </h3>
            </div>

            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl leading-7 text-slate-600">
                Bạn chỉ cần gửi fanpage, hình ảnh, bảng giá và nhu cầu chính.
                Quân Web Studio sẽ đề xuất bố cục phù hợp với ngành của bạn.
              </p>

              <a href="#contact" className="btn-primary shrink-0">
                Gửi nhu cầu
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}