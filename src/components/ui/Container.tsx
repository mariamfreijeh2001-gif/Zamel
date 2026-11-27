import { cn } from "@/lib/utils";

export function Container({ className, children, as: Tag = "div" }: { className?: string; children: React.ReactNode; as?: "div" | "section" | "nav" | "header" | "footer" }) {
  return <Tag className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8", className)}>{children}</Tag>;
}
