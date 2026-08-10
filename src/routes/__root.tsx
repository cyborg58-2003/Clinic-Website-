import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Phone, Menu, X, Calendar, Instagram, Facebook, Youtube, Mail, MapPin } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const C = {
  primary: "var(--color-navy)", // deep steel blue
  primaryDark: "#1F334A", // darker steel blue
  secondary: "var(--color-gold)", // warm gold
  accent: "#4A7FA5", // medium blue
  bg: "var(--color-background)", // very light blue-grey
  altBg: "#EEF2F6", // slightly deeper cool grey
  white: "#FFFFFF",
  textDark: "#1A2B3C", // dark navy charcoal
  textMuted: "var(--color-text-body)", // blue-grey muted
  border: "#D0DAE6", // cool blue-grey border
  wa: "#4CAF7D",
};

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const TEL = "tel:+923415555223";
const WA = "https://wa.me/923415555223";
const IG = "https://www.instagram.com/dfjclinics/";
const FB = "https://www.facebook.com/DFJCLINICS/";
const YT = "https://www.youtube.com/@DFJCLINICS";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </Link>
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
      { title: "Dr Farha Javaid Clinics | AGW" },
      {
        name: "description",
        content:
          "Dr Farha Javaid Clinics | AGW – Pakistan's first certified Aesthetic Gynecologist",
      },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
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

import { initScrollReveal } from "../lib/reveal";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    initScrollReveal();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* NAVBAR — fixed so it always stays at top regardless of parent layout */}
      <Navbar />

      {/* MAIN OUTLET — padded top to clear the 84px fixed navbar */}
      <div
        style={{
          ...body,
          backgroundColor: C.bg,
          color: C.textDark,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          paddingTop: 84,
        }}
      >
        <main id="main" className="flex-grow">
          <Outlet />
        </main>

        {/* FOOTER */}
        <Footer />

        {/* FLOATING WHATSAPP BUTTON */}
        <FloatingWhatsApp />
      </div>
    </QueryClientProvider>
  );
}
