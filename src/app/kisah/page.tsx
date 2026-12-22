import { Reveal } from "@/components/ui/Reveal";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { StoryList } from "@/features/stories/StoryList";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ruang Kisah — Jejak Ikhtiar",
  description:
    "Kumpulan kisah perjalanan menghadapi penolakan kerja, salah jurusan, dan usaha gagal dengan label sumber transparan.",
};

export default function KisahPage() {
  return (
    <>
      <StoryList />
      <Reveal>
        <VerseBand />
      </Reveal>
    </>
  );
}