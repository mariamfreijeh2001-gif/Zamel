import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "mint";

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
  light: "btn-light",
  mint: "btn-mint",
};

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
  size?: "md" | "lg";
}

export function CtaLink({ href, children, variant = "primary", className, arrow = false, external = false, size = "md" }: CtaLinkProps) {
  const classes = cn(variants[variant], size === "lg" && "px-6 py-3.5 text-base", className);
  const content = (
    <>
      <span>{children}</span>
      {arrow ? <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" /> : null}
    </>
  );
  if (external || href.startsWith("http")) {
    return (
      <a href={href} className={cn("group", classes)} rel="noopener">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("group", classes)}>
      {content}
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900", className)}>
      <span className="underline decoration-mint-400 decoration-2 underline-offset-4 group-hover:decoration-forest-700">{children}</span>
      <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
