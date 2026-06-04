import { site } from "@/data/home";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="container-page flex flex-col justify-between gap-5 text-sm text-slate-500 md:flex-row md:items-center">
        <div>
          <p className="font-black text-slate-950">{site.name}</p>
          <p className="mt-1">{site.slogan}</p>
        </div>

        <div className="flex flex-wrap gap-4 font-semibold">
          <a href="#problems" className="hover:text-blue-600">
            Vấn đề
          </a>
          <a href="#solutions" className="hover:text-blue-600">
            Giải pháp
          </a>
          <a href="#real-projects" className="hover:text-blue-600">
            Dự án
          </a>
          <a href="#pricing" className="hover:text-blue-600">
            Bảng giá
          </a>
        </div>
      </div>
    </footer>
  );
}