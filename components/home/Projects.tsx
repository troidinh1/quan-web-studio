import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  MonitorSmartphone,
} from "lucide-react";
import { projects } from "@/data/home";
import SectionIntro from "./SectionIntro";

export default function Projects() {
  return (
    <section
      id="real-projects"
      className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white py-24"
    >
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute bottom-20 right-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="container-page relative">
        <SectionIntro
          eyebrow="Dự án thật"
          title="Portfolio giúp khách thấy năng lực trước khi quyết định liên hệ."
          desc="Các dự án được trình bày như case study ngắn, giúp khách hiểu loại website, giao diện và giá trị khi áp dụng vào mô hình kinh doanh của họ."
        />

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_100px_rgba(37,99,235,0.14)]"
            >
              <div
                className={`grid lg:grid-cols-[1.08fr_0.92fr] ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative bg-gradient-to-br from-blue-100 via-white to-violet-100 p-5 md:p-8">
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
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                        priority={index === 0}
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-9 left-9 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-slate-900/10">
                    <div className="flex items-center gap-2">
                      <MonitorSmartphone className="h-5 w-5 text-blue-600" />
                      <p className="text-sm font-black text-slate-800">
                        Giao diện thật
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                  <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
                    <BadgeCheck className="h-4 w-4" />
                    {project.category}
                  </div>

                  <h3 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-5 text-lg leading-8 text-slate-600">
                    {project.desc}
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
                      {project.value}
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