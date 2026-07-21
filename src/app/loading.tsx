import { personalConfig } from "@/config";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />
          <span className="gradient-text font-display text-2xl font-bold">
            {personalConfig.initials}
          </span>
        </div>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-marquee bg-gradient-to-r from-[#7C5CFC] to-[#3B82F6]" />
        </div>
      </div>
    </div>
  );
}