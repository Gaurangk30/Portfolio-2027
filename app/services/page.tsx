import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "What I can do", alternates: { canonical: "/services/" } };

export default function Page() {
  return <ComingSoon scene="Scene 07" title="What I can do" line="Scripts, direction, campaigns and events." />;
}
