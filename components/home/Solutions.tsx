import {
  Layers3,
  LayoutDashboard,
  MousePointerClick,
  SearchCheck,
} from "lucide-react";
import { solutions } from "@/data/home";
import SectionIntro from "./SectionIntro";

const iconMap = {
  Layers3,
  MousePointerClick,
  LayoutDashboard,
  SearchCheck,
};

export default function Solutions() {
  return (
    <section id="solutions" className="bg-gradient-to-b from-blue-50/70 to-white py-24">
      <div className="container-page">
        <SectionIntro
          eyebrow="Giải pháp Quân Web Studio"
          title="Xây website theo mục tiêu chuyển đổi, không làm giao diện cho có."
          desc="Mỗi website được thiết kế xoay quanh hành vi khách hàng: xem nhanh, hiểu nhanh, tin nhanh và liên hệ nhanh."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];

            return (
              <article
                key={item.title}
                className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-black text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}