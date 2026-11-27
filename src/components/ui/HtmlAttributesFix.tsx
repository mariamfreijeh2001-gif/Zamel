"use client";

import { useEffect } from "react";
import { fontClassNames } from "@/lib/fonts";
import { isRtl } from "@/i18n/routing";

/**
 * Next.js renders thrown 404s inside its own <html id="__next_error__"> shell, which drops the
 * locale layout's lang/dir/font attributes. This restores them after hydration on not-found pages.
 */
export function HtmlAttributesFix({ locale }: { locale: string }) {
  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("lang") !== locale) root.setAttribute("lang", locale);
    root.setAttribute("dir", isRtl(locale) ? "rtl" : "ltr");
    for (const cls of fontClassNames.split(" ")) root.classList.add(cls);
  }, [locale]);
  return null;
}
