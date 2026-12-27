import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { categoryBySlug } from "@/content/categories";

const category = categoryBySlug("soap");

export const metadata: Metadata = {
  title: "Hemp Soap",
  description: "Small-batch hemp soap, simple and honest, is in the works. Get notified when it's ready.",
  alternates: { canonical: "/soap/" },
};

export default function SoapPage() {
  return <ComingSoon category={category} />;
}
