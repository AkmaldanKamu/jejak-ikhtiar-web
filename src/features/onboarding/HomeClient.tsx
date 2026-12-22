"use client";

import { Reveal } from "@/components/ui/Reveal";
import { HeroStart } from "@/features/onboarding/HeroStart";
import { VerseBand } from "@/features/onboarding/VerseBand";
import { StoryList } from "@/features/stories/StoryList";
import { DayWorkspace } from "@/features/studio/DayWorkspace";
import { ProgressStepper } from "@/features/studio/ProgressStepper";
import { useState } from "react";

export function HomeClient() {
  const [isStuck, setIsStuck] = useState(false);

  return (
    <>
      <div className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#165b43_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.045] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_76%)]"
        />
        <div className="relative mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-start gap-9 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-14">
          <HeroStart />
          <div className="motion-safe:animate-enter-up [animation-delay:160ms]">
            <ProgressStepper />
          </div>
        </div>
      </div>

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