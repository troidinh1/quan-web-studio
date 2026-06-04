import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MessageCircle,
  MonitorSmartphone,
  Store,
} from "lucide-react";
import { problems } from "@/data/home";

const iconMap = {
  Store,
  MessageCircle,
  MonitorSmartphone,
  BarChart3,
};

export default function Problems() {
  return (
    <section
      id="problems"
      className="section-problems section-divider relative overflow-hidden py-24"
      >
      <div className="absolute left-[-160px] top-24 h-[420px] w-[420px] rounded-full bg-blue-200/35 blur-3xl" />
      <div className="absolute right-[-140px] bottom-10 h-[420px] w-[420px] rounded-full bg-sky-200/35 blur-3xl" />

      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              // 02. Vấn đề khách hàng
            </p>

            <h2 className="max-w-xl text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
              Có khách quan tâm,
              <br />
              nhưng chưa đủ lý do
              <br />
              <span className="text-blue-600">để liên hệ ngay.</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Website tốt giúp khách hiểu nhanh bạn bán gì, vì sao nên tin và
              nên liên hệ bằng cách nào.
            </p>

            <div className="mt-8 max-w-xl rounded-[2rem] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-500/10 backdrop-blur">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <AlertCircle className="h-7 w-7" />
              </div>

              <h3 className="text-2xl font-black text-slate-950">
                Điểm yếu cần xử lý
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Nhiều chủ kinh doanh có sản phẩm tốt, nhưng thông tin online
                còn rời rạc nên khách phải hỏi lại nhiều lần hoặc rời đi trước
                khi liên hệ.
              </p>

              <a
                href="#services"
                className="mt-6 inline-flex items-center gap-2 font-black text-blue-700 transition hover:gap-3"
              >
                Xem gói dịch vụ phù hợp
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {problems.map((item, index) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];

              return (
                <article
                  key={item.title}
                  className={`group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10 ${
                    index === 0 ? "md:mt-8" : ""
                  } ${index === 3 ? "md:-mt-8" : ""}`}
                >
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-blue-50 opacity-0 transition group-hover:opacity-100" />

                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-7 w-7" />
                      </div>

                      <span className="text-sm font-black text-slate-300">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-black leading-tight text-slate-950 md:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                      {item.desc}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-black text-blue-700">
                      <CheckCircle2 className="h-5 w-5" />
                      Cần tối ưu trước khi chạy quảng cáo
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}