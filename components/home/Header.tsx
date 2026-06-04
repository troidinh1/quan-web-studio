import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  MonitorSmartphone,
  SearchCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { pricing, site } from "@/data/home";

const serviceIcons = [MonitorSmartphone, ShoppingBag, LayoutDashboard];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-blue-100/70 bg-white/92 backdrop-blur-2xl">
      <div className="container-page flex h-20 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Về trang chủ Quân Web Studio"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-slate-950 shadow-lg shadow-blue-500/20 transition group-hover:-translate-y-0.5">
            <Image
              src={site.logo}
              alt={site.name}
              fill
              sizes="48px"
              className="object-contain p-1.5"
              priority
            />
          </div>

          <div>
            <p className="text-lg font-black tracking-tight text-slate-950 transition group-hover:text-blue-700">
              Quân Web Studio
            </p>
            <p className="text-xs font-bold text-slate-500">
              Website / Landing Page / Admin
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-black text-slate-700 lg:flex">
          <Link href="/#about" className="transition hover:text-blue-600">
            Giới thiệu
          </Link>

          <div className="group relative flex h-20 items-center">
            <Link
              href="/#services"
              className="flex items-center gap-1 transition hover:text-blue-600"
            >
              Dịch vụ
              <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </Link>

            <div className="pointer-events-none absolute left-1/2 top-[70px] z-50 w-[410px] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:top-[60px] group-hover:opacity-100">
              <div className="rounded-[1.6rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-blue-500/10">
                <div className="mb-2 flex items-center gap-2 px-3 py-2">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-600">
                    Chọn dịch vụ phù hợp
                  </p>
                </div>

                <div className="grid gap-2">
                  {pricing.slice(0, 3).map((item, index) => {
                    const Icon = serviceIcons[index] || Sparkles;

                    return (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className="group/item flex gap-4 rounded-2xl p-4 transition hover:bg-blue-50"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="font-black text-slate-950 transition group-hover/item:text-blue-700">
                            {item.name}
                          </p>
                          <p className="mt-1 line-clamp-2 text-sm font-semibold leading-6 text-slate-500">
                            {item.price} • {item.badge}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-2 grid gap-2">
                  <Link
                    href="/services"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 font-black text-white transition hover:bg-blue-700"
                  >
                    Xem tất cả dịch vụ
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/find-solution"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 font-black text-blue-700 transition hover:bg-blue-100"
                  >
                    <SearchCheck className="h-4 w-4" />
                    Tìm gói phù hợp
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link href="/#real-projects" className="transition hover:text-blue-600">
            Dự án đã làm
          </Link>

          <Link href="/#services" className="transition hover:text-blue-600">
            Bảng giá
          </Link>

          <Link href="/#process" className="transition hover:text-blue-600">
            Quy trình
          </Link>

          <Link href="/#contact" className="transition hover:text-blue-600">
            Liên hệ
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={site.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-blue-600 bg-white px-6 py-3 font-black text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white"
          >
            Đăng ký tư vấn
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={site.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-black text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
          >
            Zalo
          </a>
        </div>

        <a
          href={site.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-500/20 md:hidden"
        >
          Zalo
        </a>
      </div>
    </header>
  );
}