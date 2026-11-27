import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "@/i18n/navigation";
import { slugify } from "@/lib/markdown";

function textOf(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(textOf).join("");
  if (children && typeof children === "object" && "props" in children) {
    return textOf((children as { props: { children?: React.ReactNode } }).props.children);
  }
  return "";
}

/** Highlights [PLACEHOLDER: ...] / [يُستكمل لاحقًا: ...] markers in legal drafts. */
function withPlaceholders(children: React.ReactNode): React.ReactNode {
  if (typeof children !== "string") return children;
  const parts = children.split(/(\[(?:PLACEHOLDER|يُستكمل لاحقًا)[^\]]*\])/g);
  if (parts.length === 1) return children;
  return parts.map((part, i) =>
    /^\[(?:PLACEHOLDER|يُستكمل لاحقًا)/.test(part) ? (
      <mark key={i} className="placeholder-mark">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

const localePathPattern = /^\/(en|ar)(\/|$)/;

const components: Components = {
  h2: ({ children }) => {
    const text = textOf(children);
    return <h2 id={slugify(text)}>{children}</h2>;
  },
  a: ({ href, children }) => {
    if (href && localePathPattern.test(href)) {
      // Strip the locale prefix; next-intl's Link re-applies the active locale.
      const stripped = href.replace(localePathPattern, "/");
      return <Link href={stripped}>{children}</Link>;
    }
    if (href && href.startsWith("/")) {
      return <Link href={href}>{children}</Link>;
    }
    return (
      <a href={href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  },
  p: ({ children }) => <p>{Array.isArray(children) ? children.map((c, i) => <span key={i}>{withPlaceholders(c)}</span>) : withPlaceholders(children)}</p>,
  li: ({ children }) => <li>{Array.isArray(children) ? children.map((c, i) => <span key={i}>{withPlaceholders(c)}</span>) : withPlaceholders(children)}</li>,
  td: ({ children }) => <td>{Array.isArray(children) ? children.map((c, i) => <span key={i}>{withPlaceholders(c)}</span>) : withPlaceholders(children)}</td>,
};

export function Markdown({ content }: { content: string }) {
  return (
    <div className="prose-zameel">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
