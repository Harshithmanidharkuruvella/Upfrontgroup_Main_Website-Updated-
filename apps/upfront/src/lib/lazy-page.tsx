import { lazy, useLayoutEffect, useState, type ComponentType } from "react";

type Load = () => Promise<{ default: ComponentType }>;

/** A page in its own download. Once `preload` has run, opening it is instant, with no blank step in between. */
export function lazyPage(load: Load) {
  let ready: ComponentType | undefined;
  const preload = () =>
    load().then((module) => {
      ready = module.default;
      return module;
    });
  const Waiting = lazy(preload);

  function Page() {
    const [View] = useState<ComponentType>(() => ready ?? Waiting);
    // Runs once the page itself is in place, so a #section link finds its target.
    useLayoutEffect(() => {
      const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    }, []);
    return <View />;
  }
  return Object.assign(Page, { preload });
}
