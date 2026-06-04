import { FileText, Headphones, Rocket, ShieldCheck } from "lucide-react";
import { commitments } from "@/data/home";
import SectionIntro from "./SectionIntro";

const iconMap = {
  ShieldCheck,
  FileText,
  Rocket,
  Headphones,
};

export default function Commitments() {
  return (
    <section className="bg-white py-24">
      <div className="container-page">
        <SectionIntro
          eyebrow="Cam kết hỗ trợ"
          title="Không chỉ bàn giao giao diện, mà còn giúp khách dùng được website."
          desc="Một website bán cho khách thật cần có hướng dẫn, hỗ trợ và khả năng nâng cấp sau khi bàn giao."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];

            return (
              <article
                key={item.title}
                className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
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