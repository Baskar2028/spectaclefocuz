import React, { useState } from "react";
import { reviews } from "./content";
import { ArrowLeft, ArrowRight } from "lucide-react";
const preview =
  import.meta.env.DEV &&
  new URLSearchParams(location.search).get("preview") === "reviews";
const entries = preview
  ? [
      "My favourite photograph is of Amma laughing as she fixed my flowers. I didn’t even know anyone had seen us.",
      "We were both nervous about portraits. A short walk together was all it took to feel comfortable.",
      "The film caught my father humming along to the music. That’s the part I keep going back to.",
      "Our grandparents couldn’t be there for every ceremony. Sitting with them and going through the album felt like sharing the day again.",
      "I remember the rush of the morning. The photographs gave me a chance to see all the quiet things happening around me.",
    ].map((quote) => ({ quote }))
  : reviews;
export default function Reviews() {
  const [i, set] = useState(0);
  if (!entries.length) return null;
  return (
    <section className="intro reviews">
      <h2>Kind words</h2>
      <blockquote key={i} aria-live="polite">
        “{entries[i].quote}”<cite>{entries[i].name}</cite>
      </blockquote>
      {entries.length > 1 && (
        <>
          <button
            aria-label="Previous testimonial"
            onClick={() => set((i + entries.length - 1) % entries.length)}
          >
            <ArrowLeft />
          </button>
          {i + 1} / {entries.length}
          <button
            aria-label="Next testimonial"
            onClick={() => set((i + 1) % entries.length)}
          >
            <ArrowRight />
          </button>
        </>
      )}
    </section>
  );
}
