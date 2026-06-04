import {
  BarChart3,
  MessageCircle,
  MonitorSmartphone,
  Store,
} from "lucide-react";
import { problems } from "@/data/home";
import SectionIntro from "./SectionIntro";

const iconMap = {
  Store,
  MessageCircle,
  MonitorSmartphone,
  BarChart3,
};

export default function Problems() {
  return (
    <section id="problems" className="bg-white py-24">
      <div className="container-page">
        <SectionIntro
          eyebrow="Vấn đề khách hàng"
          title="Nhiều chủ kinh doanh có khách quan tâm nhưng chưa chốt được tốt."
          desc="Website không chỉ để đẹp. Nó giúp gom thông tin, tạo niềm tin, giải thích giá trị và đưa khách đến hành động liên hệ rõ ràng hơn."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {problems.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];

            return (
              <article
                key={item.title}
                className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="text-2xl font-black text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-4 leading-8 text-slate-600">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}