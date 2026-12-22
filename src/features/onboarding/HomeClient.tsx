"use client";

import { Reveal } from "@/components/ui/Reveal";
import { HeroStart } from "@/features/onboarding/HeroStart";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { StoryList } from "@/features/stories/StoryList";
import { DayWorkspace } from "@/features/studio/DayWorkspace";
import { ProgressStepper } from "@/features/studio/ProgressStepper";
import Image from "next/image";
import { useState } from "react";

export function HomeClient() {
  const [isStuck, setIsStuck] = useState(false);

  return (
    <>
      <section className="mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-start gap-9 py-10 lg:grid-cols-[1.12fr_0.88fr] lg:py-14">
        <HeroStart />

        <div className="flex flex-col gap-5 motion-safe:animate-enter-up [animation-delay:140ms]">
          <figure className="overflow-hidden rounded-box border border-base-300 bg-base-100">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/hero-meja-pagi.webp"
                alt="Meja kayu pagi hari dengan sketsa halaman web sederhana, kopi hangat, dan laptop"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover brightness-[0.98] contrast-[1.02]"
              />
            </div>
            <figcaption className="border-t border-base-300/70 px-4 py-2 text-xs text-ink-muted">
              Ilustrasi suasana 15 menit pertama — kertas, pulpen, dan satu target kecil.
            </figcaption>
          </figure>

          <ProgressStepper />
        </div>
      </section>

      <Reveal>
        <VerseBand isStuck={isStuck} />
      </Reveal>

      <Reveal delayMs={60}>
        <DayWorkspace onStuckChange={setIsStuck} />
      </Reveal>

      <Reveal delayMs={60}>
        <StoryList />
      </Reveal>
    </>
  );
}