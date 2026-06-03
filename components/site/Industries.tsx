import {
  Building2,
  Coffee,
  Hotel,
  Scissors,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { industries } from "@/data/site";

const icons = [ShoppingBag, Hotel, Building2, Coffee, Scissors, Sparkles];

export default function Industries() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      <div className="container-page">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Ngành phù hợp
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Thiết kế website cho những mô hình kinh doanh dễ chốt khách.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Mỗi ngành sẽ có cách trình bày khác nhau: shop cần bán hàng nhanh,
              khách sạn cần xem phòng nhanh, spa cần tạo niềm tin và đặt lịch nhanh.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-blue-50 px-6 py-4">
            <p className="text-sm font-black text-blue-700">
              Tư vấn bố cục theo từng ngành
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, index) => {
            const Icon = icons[index] || Sparkles;

            return (
              <article
                key={item.name}
                className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-100 blur-3xl transition group-hover:bg-violet-100" />

                <div className="relative flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20">
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-slate-950">
                      {item.name}
                    </h3>

                    <p className="mt-2 leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}