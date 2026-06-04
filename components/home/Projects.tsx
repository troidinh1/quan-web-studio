import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  FolderKanban,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";
import { projects } from "@/data/home";

export default function Projects() {
  const portfolioItems = projects.slice(0, 4);
  const firstProject = projects[0];

  return (
    <section
  id="real-projects"
  className="section-portfolio section-divider relative overflow-hidden py-24"
>
      <div className="absolute left-[-180px] top-20 h-[460px] w-[460px] rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute right-[-160px] bottom-20 h-[460px] w-[460px] rounded-full bg-sky-200/30 blur-3xl" />

      <div className="container-page relative">
        <div className="mb-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              // 05. Dự án thực tế
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
              Portfolio rõ ràng,
              <br />
              giúp khách đánh giá
              <br />
              <span className="text-blue-600">năng lực trước khi liên hệ.</span>
            </h2>
          </div>

          <div className="rounded-[2rem] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-500/10 backdrop-blur">
            <p className="text-lg leading-8 text-slate-600">
              Mỗi dự án được trình bày như một case study ngắn: ngành nghề, giao
              diện, mục tiêu website và giá trị khi áp dụng vào mô hình kinh
              doanh thực tế.
            </p>

            <Link
              href="/projects"
              className="mt-5 inline-flex items-center gap-2 font-black text-blue-700 transition hover:gap-3"
            >
              Xem tất cả dự án
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <article className="overflow-hidden rounded-[2.7rem] border border-blue-100 bg-white shadow-[0_28px_90px_rgba(37,99,235,0.12)]">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative bg-[linear-gradient(135deg,#dceeff_0%,#ffffff_52%,#eef3ff_100%)] p-5 md:p-8">
              <div className="overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-blue-500/10">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>

                  <div className="rounded-full bg-white px-4 py-1.5 text-xs font-black text-slate-500 shadow-sm">
                    portfolio preview
                  </div>
                </div>

                <div className="grid gap-4 p-4">
                  {portfolioItems.map((project, index) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className={`group relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                        index === 0
                          ? "min-h-[330px]"
                          : "grid min-h-[150px] grid-cols-[0.55fr_0.45fr]"
                      }`}
                    >
                      <div
                        className={`relative bg-white ${
                          index === 0 ? "h-full" : "h-full"
                        }`}
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          priority={index === 0}
                          sizes={
                            index === 0
                              ? "(max-width: 1024px) 100vw, 55vw"
                              : "(max-width: 1024px) 100vw, 26vw"
                          }
                          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      {index === 0 ? (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 pt-20">
                          <div className="flex items-end justify-between gap-4">
                            <div>
                              <p className="text-sm font-bold text-blue-100">
                                {project.category}
                              </p>
                              <h3 className="mt-1 text-2xl font-black leading-tight text-white">
                                {project.title}
                              </h3>
                            </div>

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-lg">
                              <ArrowRight className="h-5 w-5" />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col justify-center p-4">
                          <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-600">
                            {project.category}
                          </p>
                          <h3 className="mt-2 text-lg font-black leading-tight text-slate-950">
                            {project.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-slate-500">
                            {project.desc}
                          </p>
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-10 left-10 hidden rounded-2xl bg-white px-4 py-3 shadow-xl shadow-blue-500/10 md:block">
                <div className="flex items-center gap-2">
                  <MonitorSmartphone className="h-5 w-5 text-blue-600" />
                  <p className="text-sm font-black text-slate-800">
                    Giao diện website thực tế
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
                <BadgeCheck className="h-4 w-4" />
                Portfolio website
              </div>

              <h3 className="text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                Xem giao diện,
                <br />
                xem cách trình bày,
                <br />
                rồi mới ra quyết định.
              </h3>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Portfolio giúp khách thấy rõ phong cách thiết kế, cách sắp xếp
                nội dung và mức độ phù hợp với ngành của họ trước khi nhắn tư
                vấn.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                <StatCard value={`${projects.length}+`} label="dự án" />
                <StatCard value="04" label="nhóm ngành" />
                <StatCard value="24h" label="phản hồi" />
              </div>

              <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-blue-700">
                  <Sparkles className="h-5 w-5" />
                  <p className="text-sm font-black">Giá trị khi gửi khách</p>
                </div>

                <p className="leading-7 text-slate-700">
                  Thay vì chỉ nói “em làm website”, bạn có thể gửi khách xem
                  portfolio để họ tự đánh giá giao diện, cách làm và chọn mẫu phù
                  hợp với nhu cầu.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/projects" className="btn-primary">
                  Xem tất cả dự án
                  <ArrowRight className="h-5 w-5" />
                </Link>

                {firstProject ? (
                  <a
                    href={firstProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Xem website mẫu
                    <ExternalLink className="h-5 w-5" />
                  </a>
                ) : null}
              </div>

              <div className="mt-7 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <FolderKanban className="h-5 w-5" />
                </div>

                <p className="text-sm font-bold leading-6 text-slate-600">
                  Mỗi dự án có trang chi tiết riêng gồm: tổng quan, vấn đề, giải
                  pháp, hình ảnh giao diện và link website thực tế.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-2xl font-black text-slate-950">{value}</p>
      <p className="mt-1 text-sm font-bold text-slate-500">{label}</p>
    </div>
  );
}