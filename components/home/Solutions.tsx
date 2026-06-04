import {
  ArrowRight,
  CheckCircle2,
  Layers3,
  LayoutDashboard,
  MousePointerClick,
  SearchCheck,
} from "lucide-react";
import { solutions } from "@/data/home";

const iconMap = {
  Layers3,
  MousePointerClick,
  LayoutDashboard,
  SearchCheck,
};

export default function Solutions() {
  return (
    <section
  id="solutions"
  className="section-solutions section-divider relative overflow-hidden py-24"
>
      <div className="absolute left-[-180px] top-20 h-[460px] w-[460px] rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute right-[-180px] bottom-20 h-[460px] w-[460px] rounded-full bg-sky-200/30 blur-3xl" />

      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              // 03. Giải pháp Quân Web Studio
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
              Website không chỉ đẹp,
              <br />
              mà phải giúp khách
              <br />
              <span className="text-blue-600">hiểu và liên hệ nhanh.</span>
            </h2>
          </div>

          <div className="rounded-[2rem] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-500/10 backdrop-blur">
            <p className="text-lg leading-8 text-slate-600">
              Mỗi giao diện được xây theo ngành, mục tiêu chuyển đổi và hành vi
              khách hàng. Nội dung được sắp xếp để khách xem nhanh, tin nhanh và
              biết phải bấm vào đâu để liên hệ.
            </p>

            <a
              href="#services"
              className="mt-5 inline-flex items-center gap-2 font-black text-blue-700 transition hover:gap-3"
            >
              Xem gói triển khai
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {solutions.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];

            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-50 opacity-0 transition group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20 transition group-hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </div>

                    <span className="text-sm font-black text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-black leading-tight text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">{item.desc}</p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-black text-blue-700">
                    <CheckCircle2 className="h-5 w-5" />
                    Tối ưu để tư vấn khách
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[2.25rem] border border-blue-100 bg-slate-950 p-7 text-white shadow-2xl shadow-blue-500/10 md:p-9">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-200">
                Tư duy thiết kế
              </p>
              <h3 className="mt-3 text-3xl font-black leading-tight">
                Mỗi section trên website đều có nhiệm vụ riêng.
              </h3>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {["Tạo niềm tin", "Giải thích giá trị", "Dẫn khách liên hệ"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/10 p-4"
                  >
                    <CheckCircle2 className="mb-3 h-5 w-5 text-blue-200" />
                    <p className="font-black">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}