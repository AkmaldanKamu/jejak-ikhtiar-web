"use client";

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
      <div className="mx-auto grid w-[min(1080px,100%-32px)] grid-cols-1 items-start gap-9 py-11 lg:grid-cols-[1.15fr_0.85fr]">
        <HeroStart />
        <ProgressStepper />
      </div>

      <VerseBand isStuck={isStuck} />
      <DayWorkspace onStuckChange={setIsStuck} />
      <StoryList />
    </>
  );
}