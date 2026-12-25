import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Work", alternates: { canonical: "/work/" } };

export default function Page() {
  return <ComingSoon scene="Scene 06" title="Work" line="Every film, campaign and event, one card each." />;
}
