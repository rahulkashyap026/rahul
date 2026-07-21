import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="gradient-text font-display text-8xl font-bold">404</h1>
      <p className="mt-4 text-xl font-semibold">Page not found</p>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C5CFC] to-[#3B82F6] px-6 py-3 font-medium text-white transition hover:shadow-glow"
      >
        <Home className="size-4" /> Back Home
      </Link>
    </div>
  );
}