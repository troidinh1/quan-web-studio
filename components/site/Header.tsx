import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="container-page flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-slate-950 p-1.5 shadow-lg shadow-blue-500/20">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              fill
              className="object-contain p-1"
              priority
            />
          </div>

          <div>
            <p className="text-lg font-black tracking-tight text-slate-950">
              Quân Web Studio
            </p>
            <p className="text-xs font-bold text-slate-500">
              Website / Landing Page / Admin
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-black text-slate-600 md:flex">
          <a href="#services" className="transition hover:text-blue-600">
            Dịch vụ
          </a>
          <a href="#real-projects" className="transition hover:text-blue-600">
            Dự án
          </a>
          <a href="#pricing" className="transition hover:text-blue-600">
            Bảng giá
          </a>
          <a href="#process" className="transition hover:text-blue-600">
            Quy trình
          </a>
        </nav>

        <a href={siteConfig.zaloUrl} target="_blank" className="btn-primary">
          Nhắn Zalo
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}