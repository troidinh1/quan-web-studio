"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw, SearchCheck } from "lucide-react";
import FinderOption from "./FinderOption";
import FinderResult from "./FinderResult";
import { fallbackProjects, fallbackServices } from "@/lib/data/fallback";

const businessOptions = [
  {
    value: "Shop bán hàng",
    label: "Shop bán hàng",
    description: "Mỹ phẩm, thời trang, thực phẩm, sản phẩm địa phương.",
  },
  {
    value: "Khách sạn / homestay",
    label: "Khách sạn / homestay",
    description: "Cần hiển thị phòng, giá, vị trí, Zalo và form đặt phòng.",
  },
  {
    value: "Spa / salon",
    label: "Spa / salon",
    description: "Cần giới thiệu dịch vụ, bảng giá, hình ảnh và đặt lịch.",
  },
  {
    value: "Cafe / F&B",
    label: "Cafe / F&B",
    description: "Cần giới thiệu không gian, menu, bản đồ và liên hệ.",
  },
  {
    value: "Dịch vụ địa phương",
    label: "Dịch vụ địa phương",
    description: "Dịch vụ nhỏ cần trang giới thiệu chuyên nghiệp để gửi khách.",
  },
];

const goalOptions = [
  {
    value: "Giới thiệu dịch vụ",
    label: "Giới thiệu dịch vụ",
    description: "Muốn có website để khách xem thông tin và liên hệ.",
  },
  {
    value: "Bán hàng",
    label: "Bán hàng",
    description: "Cần trình bày sản phẩm, bảng giá, feedback và form đặt hàng.",
  },
  {
    value: "Đặt phòng",
    label: "Đặt phòng",
    description: "Cần khách xem phòng, giá, thời gian và gửi nhu cầu đặt phòng.",
  },
  {
    value: "Thu lead khách hàng",
    label: "Thu lead khách hàng",
    description: "Cần landing page để chạy quảng cáo và nhận thông tin khách.",
  },
  {
    value: "Có admin quản lý",
    label: "Có admin quản lý",
    description: "Cần tự thêm/sửa/xóa dữ liệu và xem khách gửi form.",
  },
];

const budgetOptions = [
  {
    value: "Khoảng 1.500.000đ",
    label: "Khoảng 1.500.000đ",
    description: "Muốn bắt đầu nhanh với landing page cơ bản.",
  },
  {
    value: "Khoảng 3.000.000đ",
    label: "Khoảng 3.000.000đ",
    description: "Muốn website chỉn chu hơn, nhiều section hơn.",
  },
  {
    value: "Từ 5.000.000đ trở lên",
    label: "Từ 5.000.000đ trở lên",
    description: "Cần admin, database hoặc chức năng quản lý.",
  },
  {
    value: "Chưa rõ, cần tư vấn",
    label: "Chưa rõ, cần tư vấn",
    description: "Chưa biết chọn gói nào, cần được gợi ý.",
  },
];

function pickServiceSlug(business: string, goal: string, budget: string) {
  if (goal === "Có admin quản lý" || budget === "Từ 5.000.000đ trở lên") {
    return "website-co-admin";
  }

  if (business === "Khách sạn / homestay" || goal === "Đặt phòng") {
    return "website-khach-san-homestay";
  }

  if (budget === "Khoảng 1.500.000đ") {
    return "landing-page";
  }

  if (
    goal === "Bán hàng" ||
    goal === "Giới thiệu dịch vụ" ||
    budget === "Khoảng 3.000.000đ"
  ) {
    return "website-tieu-chuan";
  }

  return "website-tieu-chuan";
}

function getReason(serviceTitle: string, business: string, goal: string) {
  if (serviceTitle.includes("Admin")) {
    return `Với nhu cầu ${goal.toLowerCase()}, bạn nên chọn gói có admin để dễ quản lý dữ liệu, xem lead khách hàng và cập nhật nội dung mà không cần sửa code.`;
  }

  if (business === "Khách sạn / homestay") {
    return "Mô hình lưu trú cần hiển thị phòng, giá, vị trí, nút Zalo và form đặt phòng rõ ràng. Vì vậy gói website khách sạn/homestay sẽ phù hợp nhất.";
  }

  if (serviceTitle.includes("Landing")) {
    return "Bạn đang cần bắt đầu nhanh với chi phí tối ưu. Landing page cơ bản giúp có một trang giới thiệu rõ thông tin, CTA liên hệ và phù hợp để gửi khách xem.";
  }

  return "Bạn cần một website đủ chuyên nghiệp để giới thiệu sản phẩm/dịch vụ, tạo niềm tin và dẫn khách liên hệ. Gói website tiêu chuẩn là lựa chọn cân bằng nhất.";
}

function getRelatedProject(business: string) {
  if (business === "Khách sạn / homestay") {
    const project = fallbackProjects.find((item) =>
      item.slug.includes("moc-nhien")
    );

    return project
      ? {
          title: project.title,
          url: project.demoUrl,
        }
      : undefined;
  }

  const project =
    fallbackProjects.find((item) => item.slug.includes("long-gs")) ||
    fallbackProjects[0];

  return project
    ? {
        title: project.title,
        url: project.demoUrl,
      }
    : undefined;
}

export default function SolutionFinder() {
  const [business, setBusiness] = useState("");
  const [goal, setGoal] = useState("");
  const [budget, setBudget] = useState("");
  const [showResult, setShowResult] = useState(false);

  const selectedService = useMemo(() => {
    if (!business || !goal || !budget) return null;

    const slug = pickServiceSlug(business, goal, budget);

    return fallbackServices.find((service) => service.slug === slug) || null;
  }, [business, goal, budget]);

  const relatedProject = useMemo(() => {
    if (!business) return undefined;
    return getRelatedProject(business);
  }, [business]);

  const canSubmit = Boolean(business && goal && budget && selectedService);

  function handleSubmit() {
    if (!canSubmit) return;
    setShowResult(true);
  }

  function handleReset() {
    setBusiness("");
    setGoal("");
    setBudget("");
    setShowResult(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="rounded-[2.4rem] border border-blue-100 bg-white p-5 shadow-2xl shadow-blue-500/10 md:p-7">
        <div className="mb-7 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
            <SearchCheck className="h-7 w-7" />
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
              Công cụ tư vấn nhanh
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">
              Tìm gói website phù hợp
            </h2>
            <p className="mt-2 leading-7 text-slate-600">
              Chọn 3 thông tin cơ bản để hệ thống gợi ý gói dịch vụ phù hợp với
              nhu cầu hiện tại.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <QuestionBlock
            step="01"
            title="Bạn kinh doanh lĩnh vực gì?"
            options={businessOptions}
            value={business}
            onChange={(value) => {
              setBusiness(value);
              setShowResult(false);
            }}
          />

          <QuestionBlock
            step="02"
            title="Mục tiêu chính của website?"
            options={goalOptions}
            value={goal}
            onChange={(value) => {
              setGoal(value);
              setShowResult(false);
            }}
          />

          <QuestionBlock
            step="03"
            title="Ngân sách dự kiến?"
            options={budgetOptions}
            value={budget}
            onChange={(value) => {
              setBudget(value);
              setShowResult(false);
            }}
          />
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 font-black text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
          >
            Xem gói phù hợp
            <ArrowRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-4 font-black text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
          >
            <RotateCcw className="h-5 w-5" />
            Chọn lại
          </button>
        </div>
      </div>

      <div className="lg:sticky lg:top-28">
        {showResult && selectedService ? (
          <FinderResult
            service={selectedService}
            reason={getReason(selectedService.title, business, goal)}
            projectTitle={relatedProject?.title}
            projectUrl={relatedProject?.url}
            business={business}
            goal={goal}
            budget={budget}
          />
        ) : (
          <div className="rounded-[2.25rem] border border-blue-100 bg-blue-50 p-7 shadow-xl shadow-blue-500/10">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-600">
              Kết quả gợi ý
            </p>

            <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
              Chọn đủ 3 bước để xem gói phù hợp.
            </h3>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              Hệ thống sẽ dựa trên lĩnh vực, mục tiêu và ngân sách để gợi ý gói
              website nên triển khai trước.
            </p>

            <div className="mt-6 grid gap-3">
              {[
                "Gợi ý gói dịch vụ phù hợp",
                "Giải thích lý do nên chọn",
                "Đề xuất dự án mẫu liên quan",
                "Tạo nội dung nhắn Zalo tư vấn",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-blue-100 bg-white p-4 font-bold text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionBlock({
  step,
  title,
  options,
  value,
  onChange,
}: {
  step: string;
  title: string;
  options: {
    value: string;
    label: string;
    description: string;
  }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
          {step}
        </span>
        <h3 className="text-xl font-black text-slate-950">{title}</h3>
      </div>

      <div className="grid gap-3">
        {options.map((option) => (
          <FinderOption
            key={option.value}
            label={option.label}
            description={option.description}
            active={value === option.value}
            onClick={() => onChange(option.value)}
          />
        ))}
      </div>
    </div>
  );
}