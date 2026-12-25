import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Lenses from "@/components/Lenses";
import Reel from "@/components/Reel";
import Casting from "@/components/Casting";
import Outro from "@/components/Outro";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (<><Hero /><Manifesto /><Lenses /><Reel /><Casting /><Outro /></>);
}
