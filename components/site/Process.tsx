import { processSteps } from "@/data/site";
import { ArrowRight } from "lucide-react";

export default function Process() {
  return (
    <section id="process" className="bg-white py-24">
      <div className="container-page">
        <div className="mb-16 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Quy trình làm việc
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Từ ý tưởng đến website online, rõ từng bước.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:ml-auto">
            Quy trình được thiết kế để khách dễ hiểu, bạn dễ tư vấn và dễ kiểm
            soát tiến độ khi triển khai dự án thực tế.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-blue-500 via-violet-500 to-transparent lg:block" />

          <div className="grid gap-6">
            {processSteps.map((item, index) => (
              <article
                key={item.step}
                className="group relative grid gap-6 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10 lg:grid-cols-[120px_1fr_48px]"
              >
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-950 text-2xl font-black text-white shadow-xl">
                    {item.step}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-black uppercase tracking-[0.2em] text-blue-600">
                    Giai đoạn {index + 1}
                  </p>
                  <h3 className="text-2xl font-black text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="hidden items-center justify-center lg:flex">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}