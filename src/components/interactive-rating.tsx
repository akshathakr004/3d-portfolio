"use client";

import { useState } from "react";
import Rive from "@rive-app/react-webgl2";

const ratingOptions = [1, 2, 3, 4, 5] as const;

export default function InteractiveRating() {
  const [rating, setRating] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="rating-title"
      className="mx-auto mb-16 max-w-3xl overflow-hidden rounded-2xl border border-border/70 bg-card/70"
    >
      <div className="border-b border-border/70 px-5 py-4 sm:px-7">
        <p className="text-xs uppercase tracking-[0.18em] text-primary">A little interaction</p>
        <h3 id="rating-title" className="mt-2 font-display text-xl font-semibold">
          How would you rate this portfolio?
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Click the animated stars or choose a rating below.
        </p>
      </div>

      <div className="h-40 bg-background/40 sm:h-48">
        <Rive
          src="/assets/portfolio/5-star-rating.riv"
          artboard="Artboard"
          stateMachine="Machine"
          className="h-full w-full touch-manipulation"
          aria-label="Interactive five-star rating animation. Click a star to interact."
        />
      </div>

      <div className="flex flex-col items-center border-t border-border/70 px-5 py-5 sm:flex-row sm:justify-between sm:px-7">
        <div
          role="radiogroup"
          aria-label="Rate this portfolio from one to five stars"
          className="flex items-center gap-1"
        >
          {ratingOptions.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
              onClick={() => setRating(value)}
              className={`grid size-11 place-items-center rounded-lg text-3xl leading-none transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                rating !== null && value <= rating
                  ? "text-amber-400"
                  : "text-muted-foreground/50 hover:text-amber-300"
              }`}
            >
              <span aria-hidden="true">★</span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-muted-foreground sm:mt-0">
          {rating === null
            ? "Your rating stays in this browser."
            : `Thanks — you selected ${rating} out of 5 stars.`}
        </p>
      </div>
    </section>
  );
}
