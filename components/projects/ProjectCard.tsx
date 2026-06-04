import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ExternalLink } from "lucide-react";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="relative bg-gradient-to-br from-blue-100 via-white to-violet-100 p-5">
        <div className="overflow-hidden rounded-[1.65rem] border border-white bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <span className="rounded-full bg-white px-4 py-1.5 text-xs font-black text-slate-500 shadow-sm">
              project
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full bg-white">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      <div className="p-7">
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
          <BadgeCheck className="h-4 w-4" />
          {project.category}
        </div>

        <h3 className="text-2xl font-black tracking-tight text-slate-950">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-slate-600">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href={`/projects/${project.slug}`} className="btn-primary">
            Xem chi tiết
            <ArrowRight className="h-5 w-5" />
          </Link>

          <a href={project.demoUrl} target="_blank" className="btn-secondary">
            Demo
            <ExternalLink className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}