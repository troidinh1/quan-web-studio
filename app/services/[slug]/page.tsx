import { notFound } from "next/navigation";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ServiceDetail from "@/components/services/ServiceDetail";
import { fallbackServices } from "@/lib/data/fallback";

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return fallbackServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;

  const service = fallbackServices.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Dịch vụ không tồn tại | Quân Web Studio",
    };
  }

  return {
    title: `${service.title} | Quân Web Studio`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;

  const service = fallbackServices.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <ServiceDetail service={service} />
      <Footer />
    </>
  );
}