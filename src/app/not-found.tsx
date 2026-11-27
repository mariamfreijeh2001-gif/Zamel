import Link from "next/link";

// Root-level 404 for paths outside the locale segment. Localized 404s live under [locale].
export default function RootNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#F7F7F2", color: "#202523", margin: 0 }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
          <div>
            <p style={{ letterSpacing: "0.14em", fontSize: 12, textTransform: "uppercase", color: "#2A5E55" }}>404</p>
            <h1 style={{ fontSize: 32, color: "#112D29" }}>Page not found</h1>
            <p>
              <Link href="/en" style={{ color: "#112D29" }}>
                English
              </Link>
              {" · "}
              <Link href="/ar" style={{ color: "#112D29" }}>
                العربية
              </Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
