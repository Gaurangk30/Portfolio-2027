import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about/" } };

export default function Page() {
  return <ComingSoon scene="Scene 05" title="About" line="The story of the person behind the slate." />;
}
