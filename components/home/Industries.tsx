import {
  Building2,
  Coffee,
  Hotel,
  Scissors,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { industries } from "@/data/home";
import SectionIntro from "./SectionIntro";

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
    <section className="bg-white py-24">
      <div className="container-page">
        <SectionIntro
          eyebrow="Ngành phù hợp"
          title="Thiết kế website cho những mô hình kinh doanh dễ chốt khách."
          desc="Shop cần bán hàng nhanh, khách sạn cần xem phòng nhanh, spa cần tạo niềm tin nhanh. Mỗi ngành cần một cách trình bày riêng."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];

            return (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20">
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">{item.desc}</p>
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