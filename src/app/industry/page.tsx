import IndustryPageClient from "./page-client";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://mccollinsmedia.com/industry",
  },
};

export default function IndustryPage() {
  return <IndustryPageClient />;
}
