import { Suspense, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Cursor from "@/components/cursor";

import Layout from "@/components/layout";
import { lazyPage } from "@/lib/lazy-page";

const Home = lazyPage(() => import("@/pages/home"));
const About = lazyPage(() => import("@/pages/about"));
const Services = lazyPage(() => import("@/pages/services"));
const Clients = lazyPage(() => import("@/pages/clients"));
const Careers = lazyPage(() => import("@/pages/careers"));
const Contact = lazyPage(() => import("@/pages/contact"));
const Terms = lazyPage(() => import("@/pages/terms"));
const Privacy = lazyPage(() => import("@/pages/privacy"));
const NotFound = lazyPage(() => import("@/pages/not-found"));

const queryClient = new QueryClient();

function Router() {
  // The other pages download quietly once the first one has settled.
  useEffect(() => {
    const pages = [About, Services, Clients, Careers, Contact, Home];
    let timer = 0;
    let scrolled = 0;
    const onScroll = () => (scrolled = performance.now());
    // One at a time, and never while someone is scrolling.
    const next = () => {
      timer = window.setTimeout(async () => {
        if (performance.now() - scrolled < 400) return next();
        await pages.shift()?.preload().catch(() => {});
        if (pages.length) next();
      }, 500);
    };
    next();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Layout>
      <Suspense fallback={<div className="min-h-[200svh] bg-[#04101a]" />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/clients" component={Clients} />
        <Route path="/careers" component={Careers} />
        <Route path="/contact" component={Contact} />
        <Route path="/terms" component={Terms} />
        <Route path="/privacy" component={Privacy} />
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
