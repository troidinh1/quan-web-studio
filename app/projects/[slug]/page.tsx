import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import ProjectDetailHero from "@/components/projects/ProjectDetailHero";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { fallbackProjects } from "@/lib/data/fallback";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return fallbackProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = fallbackProjects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Không tìm thấy dự án | Quân Web Studio",
    };
  }

  return {
    title: `${project.title} | Quân Web Studio`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Quân Web Studio`,
      description: project.shortDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = fallbackProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <ProjectDetailHero project={project} />
      <ProjectCaseStudy project={project} />
      <ProjectGallery images={project.gallery} title={project.title} />

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl shadow-blue-500/10 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-center">
              <div>
                <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-200">
                  Muốn làm website tương tự?
                </p>

                <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                  Gửi mô hình kinh doanh của bạn để được tư vấn bố cục phù hợp.
                </h2>

                <p className="mt-5 text-lg leading-8 text-blue-50/90">
                  Quân Web Studio có thể dựng demo theo ngành thật, dùng hình ảnh
                  và thông tin thật của bạn để dễ hình dung trước khi chốt.
                </p>
              </div>

              <a
                href="https://zalo.me/0768414111"
                target="_blank"
                className="flex items-center justify-center rounded-full bg-white px-6 py-4 font-black text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Nhắn Zalo tư vấn
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}