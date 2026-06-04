import type { Project } from "@/types/project";
import type { Service } from "@/types/service";

export const fallbackProjects: Project[] = [
  {
    id: "project-long-gs",
    slug: "long-gs-rong-nho",
    title: "LONG GS Rong Nho",
    category: "Website bán hàng",
    shortDescription:
      "Website bán rong nho có giao diện sáng, sạch, CTA đặt hàng rõ ràng và phù hợp cho shop nhỏ.",
    description:
      "LONG GS là website bán hàng cho sản phẩm rong nho. Giao diện tập trung vào sản phẩm, lợi ích, bảng giá, CTA đặt hàng, tư vấn Zalo và định hướng phát triển thành website bán hàng có giỏ hàng/admin.",
    problem:
      "Shop bán hàng qua fanpage thường bị trôi bài, khách khó xem đầy đủ sản phẩm, bảng giá và thông tin đặt hàng. Khi chạy quảng cáo hoặc gửi khách xem, fanpage chưa đủ chuyên nghiệp để tạo niềm tin nhanh.",
    solution:
      "Thiết kế landing page bán hàng rõ ràng, có hero sản phẩm nổi bật, lợi ích, gói sản phẩm, CTA đặt hàng, tư vấn Zalo và bố cục dễ xem trên điện thoại.",
    result:
      "Website giúp khách xem sản phẩm, hiểu giá trị và đặt hàng nhanh hơn. Đồng thời chủ shop có một link chuyên nghiệp để gắn fanpage, gửi khách hoặc dùng cho quảng cáo.",
    image: "/images/projects/long-gs-rong-nho.png",
    gallery: [
      "/images/projects/long-gs-rong-nho.png",
      "/images/projects/long-gs-rong-nho.png",
      "/images/projects/long-gs-rong-nho.png",
    ],
    demoUrl: "https://long-gs-rong-nho.vercel.app",
    tags: ["E-commerce", "Landing Page", "Zalo", "Đặt hàng"],
    clientType: "Shop bán hàng",
    industry: "Rong nho / thực phẩm sạch",
    features: [
      "Hero sản phẩm nổi bật",
      "Bảng giá sản phẩm",
      "CTA đặt hàng",
      "Nút Zalo tư vấn",
      "Tối ưu giao diện điện thoại",
      "Định hướng nâng cấp admin",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    isFeatured: true,
    status: "published",
    createdAt: "2026-06-01",
  },
  {
    id: "project-moc-nhien",
    slug: "moc-nhien-hotel",
    title: "Mộc Nhiên Hotel",
    category: "Website khách sạn",
    shortDescription:
      "Website khách sạn có phần xem phòng, giá, CTA đặt phòng, Zalo và giao diện phù hợp khách đặt phòng bằng điện thoại.",
    description:
      "Mộc Nhiên Hotel là website giới thiệu khách sạn, tập trung vào nhu cầu xem phòng, xem giá, liên hệ nhanh và đặt phòng. Giao diện dùng hình ảnh thật, bố cục rõ ràng và dễ tư vấn cho khách lưu trú.",
    problem:
      "Khách sạn/homestay thường phụ thuộc vào fanpage hoặc Google Maps. Khách muốn xem phòng, giá, vị trí và liên hệ nhanh nhưng thông tin bị rải rác, khó tạo cảm giác chuyên nghiệp.",
    solution:
      "Tạo landing page khách sạn với hình ảnh thật, thông tin phòng, giá tham khảo, form tìm phòng, nút Zalo/gọi lễ tân và Google Map.",
    result:
      "Website gom toàn bộ thông tin quan trọng vào một trang, giúp khách dễ xem phòng, dễ liên hệ và giúp chủ khách sạn có link chuyên nghiệp để gửi khách.",
    image: "/images/projects/moc-nhien-hotel.png",
    gallery: [
      "/images/projects/moc-nhien-hotel.png",
      "/images/projects/moc-nhien-hotel.png",
      "/images/projects/moc-nhien-hotel.png",
    ],
    demoUrl: "https://moc-nhien-hotel.vercel.app",
    tags: ["Hotel", "Booking", "Zalo", "Mobile-first"],
    clientType: "Khách sạn / nhà nghỉ",
    industry: "Lưu trú",
    features: [
      "Hero khách sạn dùng ảnh thật",
      "Thông tin phòng và giá",
      "Form tìm phòng",
      "CTA Zalo đặt phòng",
      "Google Map",
      "Tối ưu mobile",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    isFeatured: true,
    status: "published",
    createdAt: "2026-06-01",
  },
];

export const fallbackServices: Service[] = [
  {
    id: "service-landing-page",
    slug: "landing-page",
    title: "Landing Page",
    shortDescription:
      "Trang đích chuyên nghiệp để giới thiệu sản phẩm, dịch vụ và nhận khách hàng tiềm năng.",
    description:
      "Phù hợp cho cá nhân, shop nhỏ hoặc dịch vụ địa phương muốn có một trang web đẹp để gửi khách, gắn fanpage hoặc chạy quảng cáo.",
    suitableFor: ["Shop nhỏ", "Dịch vụ địa phương", "Sản phẩm mới"],
    features: ["Hero", "Bảng giá", "CTA Zalo", "Form liên hệ", "SEO cơ bản"],
    startingPrice: "Từ 1.500.000đ",
    isFeatured: true,
  },
  {
    id: "service-standard-website",
    slug: "website-tieu-chuan",
    title: "Website Tiêu Chuẩn",
    shortDescription:
      "Website đầy đủ nội dung cho shop, khách sạn, homestay, spa, cafe hoặc dịch vụ địa phương.",
    description:
      "Phù hợp khi khách cần website chỉn chu hơn landing page, có nhiều section hơn và định hướng phát triển lâu dài.",
    suitableFor: ["Shop bán hàng", "Khách sạn", "Homestay", "Spa", "Cafe"],
    features: [
      "Trang chủ chuyên nghiệp",
      "Dịch vụ/sản phẩm/phòng",
      "Google Map",
      "Form liên hệ",
      "SEO cơ bản",
    ],
    startingPrice: "Từ 3.000.000đ",
    isFeatured: true,
  },
];