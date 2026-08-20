import type { Metadata } from "next";
import { CannedExperience } from "./CannedExperience";

export const metadata: Metadata = {
  title: "CANNED / 罐头 — 原创科幻音乐剧",
  description: "应许-7上的科幻音乐剧：关于复活、拒绝与把生命归还给星球。",
};

export default function Home() {
  return <CannedExperience />;
}
