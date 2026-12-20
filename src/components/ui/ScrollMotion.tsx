"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = ".reveal-on-scroll";

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const registered = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-scroll-revealed", "true");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0.01 });

    function register(element: Element) {
      if (registered.has(element)) return;
      registered.add(element);
      observer.observe(element);
    }

    function registerWithin(root: Element) {
      if (root.matches(REVEAL_SELECTOR)) register(root);
      root.querySelectorAll(REVEAL_SELECTOR).forEach(register);
    }

    registerWithin(document.body);

    const changes = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) registerWithin(node);
        });
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          const removed = [node, ...node.querySelectorAll(REVEAL_SELECTOR)];
          for (const element of removed) {
            if (!registered.has(element) || element.isConnected) continue;
            observer.unobserve(element);
            registered.delete(element);
          }
        });
      }
    });
    changes.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      changes.disconnect();
      registered.forEach((element) => element.removeAttribute("data-scroll-revealed"));
    };
  }, [pathname]);

  return null;
}
