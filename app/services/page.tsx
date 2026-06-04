import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  Sparkles,
} from "lucide-react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ServiceCard from "@/components/services/ServiceCard";
import { fallbackServices } from "@/lib/data/fallback";
import { site } from "@/data/home";

export const metadata = {
  title: "Dịch vụ thiết kế website | Quân Web Studio",
  description:
    "Các dịch vụ thiết kế website, landing page, website khách sạn, website có admin của Quân Web Studio.",
};

export default function ServicesPage() {
  const services = fallbackServices;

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
                  // Dịch vụ
                </p>

                <h1 className="text-5xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-6xl">
                  Giải pháp website cho từng nhu cầu kinh doanh
                </h1>
              </div>

              <div className="rounded-[2rem] border border-blue-100 bg-white/85 p-6 shadow-xl shadow-blue-500/10 backdrop-blur">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Sparkles className="h-6 w-6" />
                </div>
                <p className="text-lg leading-8 text-slate-700">
                  Chọn gói phù hợp với mô hình hiện tại: landing page cơ bản,
                  website tiêu chuẩn, website có admin hoặc website riêng cho
                  khách sạn/homestay.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-clean section-divider py-20">
          <div className="container-page">
            <div className="mb-10 grid gap-6 rounded-[2rem] border border-blue-100 bg-blue-50 p-6 md:grid-cols-3 md:p-8">
              {[
                "Tư vấn theo nhu cầu thật",
                "Có thể xem dự án mẫu",
                "Dễ nâng cấp admin sau này",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                  <p className="font-black text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-final-cta py-20 text-white">
          <div className="container-page">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 shadow-2xl shadow-blue-950/20 backdrop-blur md:p-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-center">
                <div>
                  <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-blue-200">
                    Chưa biết chọn gói nào?
                  </p>
                  <h2 className="text-4xl font-black leading-tight md:text-5xl">
                    Gửi fanpage, mình tư vấn gói phù hợp.
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-50/80">
                    Nếu bạn chưa biết nên làm landing page, website tiêu chuẩn
                    hay website có admin, hãy gửi thông tin để được tư vấn hướng
                    làm phù hợp.
                  </p>
                </div>

                <a
                  href={site.zaloUrl}
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Nhắn Zalo tư vấn
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}