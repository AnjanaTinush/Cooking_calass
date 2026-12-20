"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { googleGuestReviews } from "@/data/reviews";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const SCROLL_SPEED = 38;
const PREVIEW_LENGTH = 120;
const LOOP_CARD_COUNT = 6;
type GuestReview = (typeof googleGuestReviews)[number];

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function ReviewStars() {
  return (
    <div className="flex gap-0.5 text-[#C58A27]" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 2 3 6.5 7 .9-5.1 4.9 1.3 7L12 18l-6.2 3.3 1.3-7L2 9.4l7-.9L12 2Z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review, duplicate, onExpand }: { review: GuestReview; duplicate: boolean; onExpand: () => void }) {
  const hasMore = review.quote.length > PREVIEW_LENGTH;
  const preview = hasMore
    ? `${review.quote.slice(0, PREVIEW_LENGTH).replace(/\s+\S*$/, "")}…`
    : review.quote;

  return (
    <blockquote
      aria-hidden={duplicate || undefined}
      className="flex h-[232px] w-[252px] shrink-0 flex-col rounded-2xl border border-brand/10 bg-white p-4 shadow-xs sm:w-[270px]"
    >
      <div className="flex items-center justify-between">
        <ReviewStars />
        <span aria-hidden="true" className="font-serif text-3xl leading-none text-brand/20">“</span>
      </div>
      <p className={`mt-2 text-sm leading-5 text-foreground/85 ${hasMore ? "line-clamp-4" : ""}`}>{preview}</p>
      {hasMore && (
        <button
          type="button"
          tabIndex={duplicate ? -1 : undefined}
          aria-label={`See more of ${review.name}'s review`}
          className="mt-1 self-start rounded text-xs font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          onClick={onExpand}
        >
          See more
        </button>
      )}
      <footer className="mt-auto flex items-center gap-2.5 border-t border-brand/10 pt-3">
        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-semibold text-brand">
          {review.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-brand" title={review.name}>{review.name}</p>
          <p className="mt-0.5 text-[11px] text-muted">Google review</p>
        </div>
      </footer>
    </blockquote>
  );
}

export function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const interactionUntil = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [selectedReview, setSelectedReview] = useState<GuestReview | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion || hovered || focused || selectedReview || !inView) return;

    let frame: number;
    let lastTime = 0;
    let position = track.scrollLeft;
    const first = track.children[0] as HTMLElement;
    const loopStart = track.children[googleGuestReviews.length] as HTMLElement;
    if (!loopStart) return;

    let loopWidth = loopStart.offsetLeft - first.offsetLeft;
    const observer = new ResizeObserver(() => {
      loopWidth = loopStart.offsetLeft - first.offsetLeft;
      position = track.scrollLeft;
    });
    observer.observe(track);

    function animate(now: number) {
      const elapsed = lastTime ? Math.min(now - lastTime, 50) : 0;
      lastTime = now;

      if (document.hidden || now < interactionUntil.current || loopWidth <= 0) {
        position = track!.scrollLeft;
      } else {
        position += SCROLL_SPEED * elapsed / 1000;
        if (position >= loopWidth) position %= loopWidth;
        track!.scrollLeft = position;
      }
      frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [hovered, focused, selectedReview, inView, reducedMotion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedReview && dialog && !dialog.open) dialog.showModal();
  }, [selectedReview]);

  function pauseForInteraction() {
    interactionUntil.current = performance.now() + 2500;
  }

  const reviews = reducedMotion
    ? googleGuestReviews
    : [...googleGuestReviews, ...googleGuestReviews.slice(0, LOOP_CARD_COUNT)];

  return (
    <div className="reveal-on-scroll mt-6">
      <div
        ref={trackRef}
        aria-label="Guest reviews. Scroll horizontally to read more."
        role="region"
        tabIndex={0}
        className="relative flex gap-3 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-scrollbar]:hidden"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={pauseForInteraction}
        onPointerUp={pauseForInteraction}
        onPointerCancel={pauseForInteraction}
        onWheel={pauseForInteraction}
        onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      >
        {reviews.map((review, index) => (
          <ReviewCard
            key={`${review.name}-${index}`}
            review={review}
            duplicate={index >= googleGuestReviews.length}
            onExpand={() => setSelectedReview(review)}
          />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        onClose={() => setSelectedReview(null)}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-brand/10 bg-white p-6 text-foreground shadow-2xl backdrop:bg-black/50 sm:p-8"
      >
        {selectedReview && (
          <div className="motion-entrance">
            <div className="flex items-start justify-between gap-3">
              <div>
                <ReviewStars />
                <h3 id={headingId} className="mt-3 text-lg font-semibold text-brand">{selectedReview.name}</h3>
                <p className="mt-1 text-xs text-muted">Google review</p>
              </div>
              <button type="button" aria-label="Close review" className="motion-press flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xl text-brand hover:bg-brand/20 focus-visible:outline-2 focus-visible:outline-brand" onClick={() => dialogRef.current?.close()}>×</button>
            </div>
            <p className="mt-5 text-sm leading-7 text-foreground/85 sm:text-base">{selectedReview.quote}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
