import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact/" } };

export default function Page() {
  return <ComingSoon scene="Scene 08" title="Contact" line="The quickest way to reach me is on its way." />;
}
