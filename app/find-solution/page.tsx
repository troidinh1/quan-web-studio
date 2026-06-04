import Link from "next/link";
import { ArrowLeft, Home, Sparkles } from "lucide-react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import SolutionFinder from "@/components/finder/SolutionFinder";

export const metadata = {
  title: "Tìm gói website phù hợp | Quân Web Studio",
  description:
    "Công cụ giúp khách chọn gói website phù hợp theo lĩnh vực, mục tiêu và ngân sách.",
};

export default function FindSolutionPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section-sky section-divider relative overflow-hidden py-16 md:py-20">
          <div className="container-page relative">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-blue-600"
              >
                <ArrowLeft className="h-5 w-5" />
                Về trang chủ
              </Link>

              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-black text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <Home className="h-5 w-5" />
                Quân Web Studio
              </Link>
            </div>

            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
                  // Tìm giải pháp
                </p>

                <h1 className="text-5xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-6xl">
                  Chưa biết nên chọn gói website nào?
                </h1>
              </div>

              <div className="rounded-[2rem] border border-blue-100 bg-white/85 p-6 shadow-xl shadow-blue-500/10 backdrop-blur">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Sparkles className="h-6 w-6" />
                </div>
                <p className="text-lg leading-8 text-slate-700">
                  Trả lời 3 câu hỏi ngắn về lĩnh vực, mục tiêu và ngân sách.
                  Website sẽ gợi ý gói phù hợp để bạn dễ quyết định hơn.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-clean section-divider py-20">
          <div className="container-page">
            <SolutionFinder />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}