import { notFound } from "next/navigation";
import { DefaultOgImage } from "@/data/defaultMeta";
import { getServiceDetail } from "@/lib/serviceDetailV2";
import ServicePageV2 from "@/components/features/service/v2/ServicePageV2";
import LegacyServicePage from "@/components/features/service/LegacyServicePage";

// Render on first visit, then serve from cache and refresh every 5 minutes.
export const revalidate = 300;
export async function generateStaticParams() {
  return [];
}

// The API has two response shapes for `service-details`:
//  - new: data.service (+ service_detail blocks) -> the redesigned page (ServicePageV2)
//  - old: data.service_sections                  -> the original section-by-section page (LegacyServicePage)
// getServiceDetail detects which one came back, so the site keeps working whichever API `.env` points at.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const res = await getServiceDetail(slug);

  if (!res) {
    return {
      title: "Service Not Found",
      description: "The requested service could not be found.",
    };
  }

  // the meta fields have the same names in both shapes; only the service name differs (`title` old, `name` new)
  const svc = res.shape === "new" ? res.service : res.data;
  const { meta_title, meta_description, meta_keywords, title, name, banner_value } = svc;

  const pageTitle = meta_title || title || name || "Our Service";
  const description = meta_description || "Learn more about our service";
  // Use service's own banner image or fallback
  const ogImage = banner_value || DefaultOgImage;
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/service/${slug}`;

  return {
    title: pageTitle,
    description,
    keywords: meta_keywords || "",

    // Enhanced SEO fields
    openGraph: {
      title: pageTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: meta_title || title || name || "Service banner image",
        },
      ],
      type: "website",
      url,
    },

    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImage],
    },

    alternates: {
      canonical: url,
    },
  };
}

export default async function Service({ params }) {
  const { slug } = await params;
  const res = await getServiceDetail(slug);

  if (!res) {
    notFound();
  }

  if (res.shape === "legacy") {
    return <LegacyServicePage data={res.data} slug={slug} />;
  }

  return <ServicePageV2 service={res.service} site={res.site} slug={slug} />;
}
