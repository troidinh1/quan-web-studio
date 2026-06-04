import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, MonitorSmartphone } from "lucide-react";
import type { Project } from "@/types/project";

type ProjectDetailHeroProps = {
  project: Project;
};

export default function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50/70 to-white py-20">
      <div className="container-page">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:text-blue-600"
        >
          <ArrowLeft className="h-5 w-5" />
          Quay lại dự án
        </Link>

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
              {project.category}
            </div>

            <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {project.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-600 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={project.demoUrl} target="_blank" className="btn-primary">
                Xem demo
                <ExternalLink className="h-5 w-5" />
              </a>

              <a href="#case-study" className="btn-secondary">
                Xem case study
              </a>
            </div>
          </div>

          <div className="relative rounded-[2.5rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-500/10">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <span className="rounded-full bg-white px-4 py-1.5 text-xs font-black text-slate-500 shadow-sm">
                  case study
                </span>
              </div>

              <div className="relative aspect-[16/10] bg-white">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 left-8 rounded-2xl bg-white px-4 py-3 shadow-xl">
              <div className="flex items-center gap-2">
                <MonitorSmartphone className="h-5 w-5 text-blue-600" />
                <p className="text-sm font-black text-slate-800">
                  Tối ưu mobile
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}