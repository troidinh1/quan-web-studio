import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Layers3,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { Service } from "@/types/service";

type ServiceDetailProps = {
  service: Service;
};

export default function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50/80 via-white to-white py-20">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="container-page relative">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-blue-600"
          >
            <ArrowLeft className="h-5 w-5" />
            Quay lại dịch vụ
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
                <Sparkles className="h-4 w-4" />
                {service.badge}
              </div>

              <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
                {service.title}
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                {service.description}
              </p>

              {service.includedFrom ? (
                <div className="mt-6 inline-flex rounded-2xl bg-slate-950 px-5 py-3 font-black text-white">
                  {service.includedFrom}
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://zalo.me/0768414111"
                  target="_blank"
                  className="btn-primary"
                >
                  Tư vấn dịch vụ này
                  <ArrowRight className="h-5 w-5" />
                </a>

                <Link href="/projects" className="btn-secondary">
                  Xem dự án mẫu
                </Link>
              </div>
            </div>

            <aside className="rounded-[2.25rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-blue-500/10">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
                Chi phí tham khảo
              </p>

              <p className="mt-3 text-4xl font-black text-slate-950">
                {service.startingPrice}
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
                <Clock3 className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="text-sm font-black text-blue-700">
                    Thời gian triển khai
                  </p>
                  <p className="font-bold text-slate-700">
                    {service.timeline}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-400">
                  Phù hợp
                </p>
                <p className="mt-2 font-bold leading-7 text-slate-700">
                  {service.suitableFor.slice(0, 2).join(", ")}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-3">
            <InfoBlock title="Phù hợp với" items={service.suitableFor} />
            <InfoBlock title="Gói này bao gồm" items={service.features} />
            <InfoBlock title="Lợi ích nhận được" items={service.benefits} />
          </div>
        </div>
      </section>

      {service.upgrades.length > 0 ? (
        <section className="bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="container-page">
            <div className="mb-12 max-w-3xl">
              <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
                Điểm nâng cấp
              </p>
              <h2 className="text-4xl font-black tracking-tight text-slate-950">
                Gói này khác gì so với gói thấp hơn?
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {service.upgrades.map((item) => (
                <div
                  key={item}
                  className="flex gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Layers3 className="h-6 w-6" />
                  </div>
                  <p className="font-bold leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Quy trình
            </p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950">
              Quy trình triển khai dịch vụ
            </h2>
          </div>

          <div className="grid gap-5">
            {service.process.map((item, index) => (
              <article
                key={item}
                className="grid gap-5 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm md:grid-cols-[80px_1fr]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-xl font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="text-xl font-black text-slate-950">
                    Bước {index + 1}
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">{item}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-blue-500/10 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-center">
              <div>
                <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-200">
                  Bắt đầu tư vấn
                </p>

                <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                  Muốn làm {service.title.toLowerCase()} cho mô hình của bạn?
                </h2>

                <p className="mt-5 text-lg leading-8 text-blue-50/90">
                  Gửi fanpage, hình ảnh và nhu cầu hiện tại. Quân Web Studio sẽ
                  tư vấn bố cục phù hợp trước khi chốt chi phí.
                </p>
              </div>

              <a
                href="https://zalo.me/0768414111"
                target="_blank"
                className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-black text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                <MessageCircle className="h-5 w-5" />
                Nhắn Zalo tư vấn
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
      <h2 className="text-2xl font-black text-slate-950">{title}</h2>

      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <div key={item} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <p className="font-bold leading-6 text-slate-700">{item}</p>
          </div>
        ))}
      </div>
    </article>
  );
}