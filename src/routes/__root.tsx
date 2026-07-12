import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="font-mono-label text-muted-foreground">[ 404 ]</div>
        <h1 className="font-display text-7xl mt-4">Lost in the dark</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you're looking for isn't part of this collection.
        </p>
        <div className="mt-8">
          <Link to="/" className="bracket-cta">[ RETURN HOME ]</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="font-mono-label text-muted-foreground">[ ERROR ]</div>
        <h1 className="font-display text-4xl mt-4">Something broke the shot</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Try again — or head back to the collection.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="bracket-cta-solid"
          >[ TRY AGAIN ]</button>
          <a href="/" className="bracket-cta">[ HOME ]</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NOKTURN — Dark Glam. Rebellious Streetwear." },
      { name: "description", content: "NOKTURN is a dark-glam streetwear label built on corsets, mesh, velvet and metallics. Quality over disposability. Identity over trend." },
      { name: "author", content: "NOKTURN" },
      { property: "og:title", content: "NOKTURN — Dark Glam. Rebellious Streetwear." },
      { property: "og:description", content: "NOKTURN is a dark-glam streetwear label built on corsets, mesh, velvet and metallics. Quality over disposability. Identity over trend." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#141414" },
      { name: "twitter:title", content: "NOKTURN — Dark Glam. Rebellious Streetwear." },
      { name: "twitter:description", content: "NOKTURN is a dark-glam streetwear label built on corsets, mesh, velvet and metallics. Quality over disposability. Identity over trend." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
