// One entry per project. Paste a link into href (Instagram, YouTube, Drive…) and the card becomes clickable.
export type Work = { id: string; title: string; kind: string; line: string; href: string; poster?: string; tone: string };

export const work: Work[] = [
  { id: "01", title: "Your first film", kind: "Performance ad", line: "A story-format ad. Add the hook here.", href: "", tone: "#3a1210" },
  { id: "02", title: "Your second film", kind: "Performance ad", line: "What it did and why it worked.", href: "", tone: "#101f33" },
  { id: "03", title: "A campaign", kind: "Campaign", line: "The idea in one sentence.", href: "", tone: "#1f2410" },
  { id: "04", title: "An offline event", kind: "Event marketing", line: "How you filled the room.", href: "", tone: "#2a1530" },
];
