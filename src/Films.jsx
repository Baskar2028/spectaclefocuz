import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { films } from "./films";
function Clip({ clip: [id, title, caption] }) {
  const ref = useRef();
  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) node.pause();
        else if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
          node.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <figure>
      <video
        ref={ref}
        controls
        loop
        muted
        playsInline
        preload="none"
        aria-label={title}
        poster={"/media/v" + id + ".webp"}
        src={"/media/v" + id + ".mp4"}
      />
      <figcaption>
        <h2>{title}</h2>
        <p>{caption}</p>
      </figcaption>
    </figure>
  );
}
export default function Films({ item }) {
  return (
    <section className="wrap films">
      <h1>{item.title}</h1>
      <nav aria-label="Film collections">
        {films.map((film, i) => (
          <NavLink end key={film.path} to={film.path}>
            {["Wedding", "Pre-Wedding", "Post-Wedding"][i]}
          </NavLink>
        ))}
      </nav>
      <div>
        {item.clips.map((clip) => (
          <Clip key={clip[0]} clip={clip} />
        ))}
      </div>
    </section>
  );
}
