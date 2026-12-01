import WorksPageClient from "./page-client";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://mccollinsmedia.com/works",
  },
};

export default function WorksPage() {
  return <WorksPageClient />;
}
