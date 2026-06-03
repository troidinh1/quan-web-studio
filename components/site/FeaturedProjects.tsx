import { projects } from "@/data/site";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section-padding bg-gradient-to-b from-white to-blue-50/70">
      <div className="container-page">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Dự án nổi bật
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Portfolio giúp khách thấy năng lực thật trước khi liên hệ.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Các mẫu website có thể dùng để demo khi đi chào khách shop, khách
              sạn, homestay và dịch vụ địa phương.
            </p>
          </div>

          <a href="#" className="btn-secondary">
            Xem tất cả dự án
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="relative h-60 overflow-hidden bg-gradient-to-br from-blue-50 to-violet-50">
                <div className="absolute inset-6 rounded-3xl border border-white bg-white/70 p-4 shadow-xl transition duration-300 group-hover:scale-[1.03]">
                  <div className="mb-4 flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>

                  <div className="mb-4 h-8 w-4/5 rounded-xl bg-slate-900" />
                  <div className="mb-6 h-4 w-3/5 rounded-full bg-blue-200" />

                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 rounded-2xl bg-blue-100" />
                    <div className="h-20 rounded-2xl bg-violet-100" />
                  </div>
                </div>

                <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-black text-blue-700 shadow-sm">
                  {project.category}
                </div>

                <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">
                  0{index + 1}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black text-slate-950">
                  {project.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.href}
                  className="mt-6 inline-flex items-center gap-2 font-black text-blue-600 hover:text-violet-600"
                >
                  Xem chi tiết dự án
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}