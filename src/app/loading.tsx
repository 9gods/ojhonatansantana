import { HeroLoadingIndicator } from "@/components/hero/hero-loading-indicator";

export default function Loading() {
  return (
    <main className="flex flex-1 bg-background">
      <HeroLoadingIndicator />
    </main>
  );
}
