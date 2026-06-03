import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="container-page flex flex-col justify-between gap-5 text-sm text-slate-500 md:flex-row md:items-center">
        <div>
          <p className="font-black text-slate-950">{siteConfig.name}</p>
          <p className="mt-1">{siteConfig.slogan}</p>
        </div>

        <div className="flex flex-wrap gap-4 font-semibold">
          <a href="#services" className="hover:text-blue-600">
            Dịch vụ
          </a>
          <a href="#projects" className="hover:text-blue-600">
            Dự án
          </a>
          <a href="#pricing" className="hover:text-blue-600">
            Bảng giá
          </a>
          <a href={siteConfig.zaloUrl} target="_blank" className="hover:text-blue-600">
            Zalo
          </a>
        </div>
      </div>
    </footer>
  );
}