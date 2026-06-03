import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  MonitorSmartphone,
} from "lucide-react";
import { realProjects } from "@/data/site";

export default function RealProjectShowcase() {
  return (
    <section
      id="real-projects"
      className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white py-24"
    >
      <div className="container-page">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Preview dự án thật
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Dự án thật để khách xem trước khi quyết định liên hệ.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:ml-auto">
            Portfolio không chỉ để trưng bày. Mỗi dự án được trình bày như một
            case study ngắn, giúp khách hiểu năng lực, loại website và giá trị
            khi áp dụng vào mô hình kinh doanh của họ.
          </p>
        </div>

        <div className="space-y-12">
          {realProjects.map((project, index) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
            >
              <div
                className={`grid lg:grid-cols-[1.05fr_0.95fr] ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative bg-gradient-to-br from-blue-100 via-white to-violet-100 p-6 md:p-8">
                  <div className="overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-blue-500/10">
                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-red-400" />
                        <span className="h-3 w-3 rounded-full bg-yellow-400" />
                        <span className="h-3 w-3 rounded-full bg-green-400" />
                      </div>

                      <div className="rounded-full bg-white px-4 py-1.5 text-xs font-black text-slate-500 shadow-sm">
                        project preview
                      </div>
                    </div>

                    <div className="relative aspect-[16/10] w-full bg-white">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-10 left-10 rounded-2xl bg-white px-4 py-3 shadow-xl">
                    <div className="flex items-center gap-2">
                      <MonitorSmartphone className="h-5 w-5 text-blue-600" />
                      <p className="text-sm font-black text-slate-800">
                        Giao diện thật
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
                  <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
                    <BadgeCheck className="h-4 w-4" />
                    {project.category}
                  </div>

                  <h3 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-5 text-lg leading-8 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-600 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-5">
                    <p className="text-sm font-black text-blue-700">
                      Giá trị khi đi chào khách
                    </p>
                    <p className="mt-2 leading-7 text-slate-700">
                      {project.result}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#" className="btn-primary">
                      Xem chi tiết dự án
                      <ArrowRight className="h-5 w-5" />
                    </a>

                    <a href={project.demoUrl} className="btn-secondary">
                      Xem demo
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}