import type { Href } from "expo-router";
import type { Router } from "expo-router";

type FinalizeNavigateArgs = {
  session?: { currentTask?: unknown } | null;
  decorateUrl: (url: string) => string;
};

export function createAuthNavigateHandler(router: Router, destination: Href = "/(tabs)") {
  return ({ session, decorateUrl }: FinalizeNavigateArgs) => {
    if (session?.currentTask) return;
    router.replace(decorateUrl(destination as string) as Href);
  };
}
