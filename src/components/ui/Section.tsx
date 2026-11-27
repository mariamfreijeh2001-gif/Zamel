import { cn } from "@/lib/utils";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  tone?: "cream" | "white" | "forest" | "mint";
  /** Vertical padding scale. */
  size?: "sm" | "md" | "lg";
  labelledBy?: string;
}

const tones = {
  cream: "bg-cream-100 border-t border-ink-100/70",
  white: "bg-white border-t border-ink-100/70",
  forest: "bg-forest-900 text-white",
  mint: "bg-mint-50 border-t border-ink-100/70",
};

const sizes = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-20 sm:py-32",
};

export function Section({ id, className, containerClassName, children, tone = "cream", size = "md", labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(tones[tone], sizes[size], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "center",
  id,
  light = false,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "center" | "start";
  id?: string;
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("reveal max-w-3xl", align === "center" ? "mx-auto text-center" : "text-start", className)}>
      {eyebrow ? <p className={cn("eyebrow mb-4", light && "text-mint-300")}>{eyebrow}</p> : null}
      <Tag id={id} className={cn(Tag === "h1" ? "text-display-lg" : "text-display-md", "font-semibold", light && "text-white")}>
        {heading}
      </Tag>
      {description ? <p className={cn("mt-5 text-lg leading-relaxed", light ? "text-cream-100/80" : "text-ink-500")}>{description}</p> : null}
    </div>
  );
}
