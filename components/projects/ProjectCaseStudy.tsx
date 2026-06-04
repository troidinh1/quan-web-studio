import { CheckCircle2 } from "lucide-react";
import type { Project } from "@/types/project";

type ProjectCaseStudyProps = {
  project: Project;
};

export default function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  return (
    <section id="case-study" className="bg-white py-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="h-fit rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
              Tổng quan
            </p>

            <div className="mt-6 space-y-5">
              <InfoItem label="Ngành" value={project.industry} />
              <InfoItem label="Mô hình khách" value={project.clientType} />
              <InfoItem label="Loại dự án" value={project.category} />
              <InfoItem label="Trạng thái" value="Demo / Portfolio" />
            </div>
          </aside>

          <div className="space-y-8">
            <CaseBlock title="Vấn đề ban đầu" content={project.problem} />
            <CaseBlock title="Giải pháp triển khai" content={project.solution} />
            <CaseBlock title="Giá trị mang lại" content={project.result} />

            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-black text-slate-950">
                Chức năng nổi bật
              </h2>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <p className="font-bold leading-6 text-slate-700">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-blue-100 bg-blue-50 p-7">
              <h2 className="text-2xl font-black text-slate-950">
                Công nghệ sử dụng
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white px-4 py-2 text-sm font-black text-blue-700 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-black text-slate-950">{value}</p>
    </div>
  );
}

function CaseBlock({ title, content }: { title: string; content: string }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
      <h2 className="text-2xl font-black text-slate-950">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-600">{content}</p>
    </div>
  );
}