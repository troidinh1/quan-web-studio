import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { fallbackProjects } from "@/lib/data/fallback";

export const metadata = {
  title: "Dự án | Quân Web Studio",
  description:
    "Xem các dự án website, landing page, website bán hàng và website khách sạn do Quân Web Studio thực hiện.",
};

export default function ProjectsPage() {
  const projects = fallbackProjects.filter(
    (project) => project.status === "published"
  );

  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 to-white py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600 hover:shadow-lg"
            >
              <ArrowLeft className="h-5 w-5" />
              Về trang chủ
            </Link>

            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Home className="h-5 w-5" />
              Quân Web Studio
            </Link>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Portfolio
            </p>

            <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
              Dự án website đã xây dựng
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Tổng hợp các mẫu website bán hàng, khách sạn, homestay và landing
              page có thể dùng để demo năng lực, gửi khách xem và tư vấn dịch vụ.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}