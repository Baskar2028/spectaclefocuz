import Films from "./Films";
import { films } from "./films";
import Reviews from "./Reviews";
import { WhatsAppIcon } from "./Assistant";
import { dimensions } from "./dimensions";
import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Plus,
  Minus,
  MessageCircle,
} from "lucide-react";
import { pages, services, stories, slides, faq, routes } from "./content";
import { whatsapp, instagram, facebook } from "./studio";
import { alt } from "./alt";
import Assistant from "./Assistant";

function Photo({ id, priority = false, sizes = "100vw", className = "" }) {
  const [width, height] = dimensions[id];
  return (
    <img
      data-photo={id}
      width={width}
      height={height}
      className={className}
      src={"/photos/" + id + ".webp"}
      srcSet={
        "/photos/" + id + "-s.webp 800w, /photos/" + id + ".webp " + width + "w"
      }
      sizes={sizes}
      alt={alt[id]}
      loading={priority ? "eager" : "lazy"}
      fetchpriority={priority ? "high" : "auto"}
    />
  );
}
function Brand() {
  return (
    <Link className="logo" to="/">
      SPECTACLE FOCUZ<small>PHOTOGRAPHY</small>
    </Link>
  );
}
function Header({ menu, setMenu }) {
  const transparent = ["/", "/contact"].includes(useLocation().pathname);
  const [expanded, toggle] = useState(false);
  const ref = useRef();
  const trigger = useRef();
  function close() {
    toggle(false);
    setMenu(false);
  }
  useEffect(() => {
    function dismiss(e) {
      if (e.key === "Escape") {
        close();
        if (menu) trigger.current.focus();
      } else if (!ref.current.contains(e.target)) toggle(false);
    }
    const desktop = matchMedia("(min-width: 761px)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
      document.body.style.overflow = "";
    };
  }, [menu]);
  return (
    <header
      className={transparent && !menu ? "overlay" : ""}
      ref={ref}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !menu) toggle(false);
      }}
    >
      <div className="identity" inert={menu ? "" : undefined}>
        <Brand />
      </div>
      <button
        className="mobile"
        ref={trigger}
        aria-label={menu ? "Close menu" : "Open menu"}
        aria-expanded={menu}
        onClick={() => (menu ? close() : setMenu(true))}
      >
        {menu ? <X /> : <Menu />}
      </button>
      <nav
        className={menu ? "open" : ""}
        onClick={(e) => {
          if (e.target.closest("a")) close();
        }}
      >
        {pages.map(({ path, title }, i) =>
          i === 2 || i === 3 ? (
            <div className="dropdown" key={path}>
              <div className="row">
                <NavLink to={path}>{title}</NavLink>
                <button
                  aria-label={i === 2 ? "Show services" : "Show wedding films"}
                  aria-expanded={expanded === i}
                  onClick={() => toggle(expanded === i ? false : i)}
                >
                  <ChevronDown size={15} />
                </button>
              </div>
              {expanded === i && (
                <div className="options">
                  {(i === 2 ? services : films.slice(1)).map((s) => (
                    <Link key={s.path} to={s.path}>
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <NavLink key={path} to={path}>
              {i ? title : "Home"}
            </NavLink>
          ),
        )}
      </nav>
    </header>
  );
}
function Social() {
  const [copied, set] = useState("");
  const url = encodeURIComponent(location.origin + "/");
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.origin + "/");
      set("Link copied for Instagram");
    } catch {
      set(location.origin);
    }
  }
  const camera = (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
  return (
    <>
      <div className="social">
        <a
          href={whatsapp || "https://wa.me/?text=" + url}
          aria-label={whatsapp ? "WhatsApp" : "Share on WhatsApp"}
        >
          <WhatsAppIcon />
        </a>
        {instagram ? (
          <a href={instagram} aria-label="Instagram">
            {camera}
          </a>
        ) : (
          <button
            aria-label="Copy link for Instagram"
            title="Copy link for Instagram"
            onClick={copy}
          >
            {camera}
          </button>
        )}
        <a
          href={
            facebook || "https://www.facebook.com/sharer/sharer.php?u=" + url
          }
          aria-label={facebook ? "Facebook" : "Share on Facebook"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 22v-9h3l.6-3.5H14V7.2c0-1 .3-1.8 1.8-1.8H18V2.2C17.5 2 16.4 2 15 2c-3 0-5 1.8-5 5v2.5H7V13h3v9Z" />
          </svg>
        </a>
      </div>
      <small role="status">{copied}</small>
    </>
  );
}
function Footer({ onContact }) {
  return (
    <footer>
      <div className="foot">
        <div>
          <Brand />
          <Social />
        </div>
        <div>
          <h2>
            <Link to="/services">Services</Link>
          </h2>
          <div className="directory">
            {services.map((s) => (
              <Link key={s.path} to={s.path}>
                {s.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <button className="studio-link" onClick={onContact}>
            <MessageCircle size={20} />
            Contact the studio
          </button>
        </div>
      </div>
      <div className="footbase">
        <small>© {new Date().getFullYear()} SPECTACLE FOCUZ Photography</small>
        <nav>
          {pages.map((p, i) => (
            <Link key={p.path} to={p.path}>
              {i ? p.title : "Home"}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
function Hero() {
  const [current, set] = useState(0);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!motion.matches) set((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section className="hero" aria-label="Featured photography">
      {slides.map((id, i) => (
        <Photo
          key={id}
          id={id}
          priority={i === 0}
          className={current === i ? "shown" : ""}
        />
      ))}
    </section>
  );
}
function Collection({ items }) {
  const narrative = items === stories;
  return (
    <div className={narrative ? "grid stories" : "grid service-list"}>
      {items.map(({ path, title, photos, category }) => (
        <Link key={path} to={path}>
          <div className="cover">
            <Photo
              id={photos[narrative ? 0 : 1]}
              sizes="(max-width:760px) 91vw, 34vw"
            />
          </div>
          {category && <small>{category}</small>}
          <span>{title}</span>
          {category && (
            <span className="line">
              Explore story <ArrowRight size={16} />
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}
function Invitation() {
  return (
    <section className="invite">
      <Photo id={1024994} />
      <div>
        <h2>
          Let's tell <em>your story.</em>
        </h2>
        <p>
          Where will you be, who will be there, and what’s the one moment you’d
          love to remember? Start with that. We’ll take it from there.
        </p>
        <Link className="line" to="/contact">
          Contact <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
function Home() {
  const scene = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.disconnect();
      }
    });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Hero />
      <section className="why wrap">
        <div>
          <Photo id={30304835} sizes="30vw" />
          <Photo id={2064505} sizes="23vw" />
        </div>
        <div>
          <h1>
            Why choose <em>us?</em>
          </h1>
          <p>
            Before we pick up a camera, we ask about the people and traditions
            that matter to you. That’s how we know to look for your sister tying
            the jasmine in your hair, or your grandfather’s face as you walk in.
          </p>
          <p>
            We’ll guide you through portraits and step back during the rituals,
            so you can stay with the people you love.
          </p>
          <Link className="line" to="/about">
            About SPECTACLE FOCUZ
          </Link>
        </div>
      </section>
      <section className="wrap">
        <h2>Selected stories</h2>
        <Collection items={stories} />
      </section>
      <Gallery
        mosaic
        photos={[
          35441107, 26990489, 33608800, 1456613, 30458562, 31832621, 35441685,
          3270224, 3014856,
        ]}
      />
      <div className="scene" ref={scene}>
        <Photo id={1024993} />
      </div>
      <section className="questions">
        <h2>Frequently asked questions</h2>
        {faq.map(([q, a], i) => (
          <details name="faq" key={q}>
            <summary>
              {q}
              <Plus />
              <Minus />
            </summary>
            <p>
              {a} {i === 6 && <Link to="/contact">Contact</Link>}
            </p>
          </details>
        ))}
      </section>
      <Invitation />
    </>
  );
}
function Gallery({ photos, mosaic = false, portraits = false }) {
  const dialog = useRef();
  const [index, set] = useState(0);
  function move(d) {
    set((i) => (i + d + photos.length) % photos.length);
  }
  return (
    <>
      <div
        className={
          mosaic ? "mosaic" : portraits ? "gallery portraits" : "gallery"
        }
      >
        {photos.map((id, i) => (
          <button
            key={id}
            onClick={() => {
              set(i);
              dialog.current.showModal();
            }}
          >
            <Photo
              id={id}
              sizes={
                mosaic || portraits
                  ? "(max-width:760px) 50vw, 32vw"
                  : i % 3 === 2
                    ? "100vw"
                    : "(max-width:600px) 94vw, 45vw"
              }
            />
          </button>
        ))}
      </div>
      <dialog
        className={mosaic ? "single" : ""}
        ref={dialog}
        aria-label="Photograph viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <Photo id={photos[index]} />
        <div className="row">
          {!mosaic && (
            <>
              <button aria-label="Previous image" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              {index + 1} / {photos.length}
              <button aria-label="Next image" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </>
          )}
          <button
            aria-label="Close viewer"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
      </dialog>
    </>
  );
}
function Story({ item }) {
  const { title, photos, description, detail, category } = item;
  const next = stories[(stories.indexOf(item) + 1) % stories.length];
  return (
    <article>
      <div className="feature">
        <Photo id={photos[0]} priority />
      </div>
      <div className="intro">
        <small>{category}</small>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <Gallery portraits={!!detail} photos={photos.slice(1)} />
      <div className="intro">
        {detail ? (
          <>
            <p>{detail}</p>
            <Link className="line" to="/contact">
              Contact the studio <ArrowRight />
            </Link>
          </>
        ) : (
          <div className="between">
            <Link to="/stories">All stories</Link>
            <Link className="line" to={next.path}>
              {next.title}
              <ArrowRight />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
function About() {
  return (
    <>
      <article className="about">
        <h1>About</h1>
        <p>
          At SPECTACLE FOCUZ, the photographs we come back to are often the ones
          nobody planned. A mother straightening a pleat in her daughter’s sari.
          Two people trying to keep a straight face during a portrait, just
          before they both give in.
        </p>
        <p>
          We’re a team of photographers and filmmakers who love the small,
          familiar gestures that tell you how two people belong together. Before
          we pick up a camera, we like to hear how you met, where you feel most
          at home and who you always look for in a crowded room.
        </p>
        <p>
          For a pre-wedding session, that conversation might take us to the
          stretch of beach where you spent your first evening together. We’ll
          find the light and give you a little direction, then leave you space
          to walk, talk and fall into your own rhythm. After the wedding, we can
          slow down even further and make the portraits you didn’t have time for
          on the day.
        </p>
        <p>
          Family photographs have a different pace. At a valaikappu, we watch
          for the hands slipping bangles onto a wrist and the faces gathered
          close to offer a blessing. With a newborn, we follow the baby’s lead.
          Sometimes the portrait comes between feeds, with a tiny hand tucked
          into the collar of a parent’s shirt.
        </p>
        <p>
          That same attention to detail shapes our product work. We look at how
          a surface catches the light, how a piece sits in the hand and what the
          person who made it would want you to notice first.
        </p>
        <p>
          When we put a collection together, we imagine you opening it years
          from now with someone beside you. We hope you’ll pause at a
          photograph, point to a familiar face and find yourself telling a
          story.
        </p>
      </article>
      <div className="triptych">
        <Photo id={30304835} sizes="30vw" />
        <Link to="/wedding-films">
          <Photo id={31832621} sizes="30vw" />
          <span>Wedding Films</span>
        </Link>
        <Photo id={30458562} sizes="30vw" />
      </div>
      <Reviews />
    </>
  );
}
function Contact() {
  return (
    <section className="contact-hero">
      <Photo id={1024968} priority />
      <div>
        <h1>Contact</h1>
        {whatsapp ? (
          <a
            className="connect"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            Let’s connect
          </a>
        ) : (
          <Social />
        )}
      </div>
    </section>
  );
}
export default function App() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false),
    [chat, talk] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    talk(false);
    const page = routes.find(
      (p) =>
        p.path === pathname.replace(/\/$/, "") ||
        (p.path === "/" && pathname === "/"),
    );
    document.title =
      (page?.title || "Page unavailable") + " | SPECTACLE FOCUZ Photography";
    for (const [selector, value] of Object.entries({
      'name="description"': page?.description,
      'property="og:title"': document.title,
      'property="og:description"': page?.description,
      'property="og:url"': location.href,
      'property="og:image"':
        location.origin + "/photos/" + page?.photos[0] + ".webp",
    }))
      document
        .querySelector("meta[" + selector + "]")
        ?.setAttribute("content", value || "");
    document
      .querySelector("link[rel=canonical]")
      ?.setAttribute("href", location.origin + pathname);
  }, [pathname]);
  return (
    <>
      <Header menu={menu} setMenu={setMenu} />
      <div inert={menu ? "" : undefined}>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/stories"
              element={
                <section className="wrap">
                  <h1>Stories</h1>
                  <Collection items={stories} />
                </section>
              }
            />
            <Route
              path="/services"
              element={
                <>
                  <div className="feature">
                    <Photo id={2959192} priority />
                  </div>
                  <section className="wrap">
                    <h1>Services</h1>
                    <Collection items={services} />
                  </section>
                </>
              }
            />
            {films.map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={<Films item={item} />}
              />
            ))}
            {[...stories, ...services].map((item) => (
              <Route
                path={item.path}
                key={item.path}
                element={<Story key={item.path} item={item} />}
              />
            ))}
            <Route
              path="*"
              element={
                <section className="intro">
                  <h1>Page unavailable</h1>
                  <Link to="/">Return home</Link>
                </section>
              }
            />
          </Routes>
        </main>
        <Footer onContact={() => talk(true)} />
      </div>
      <Assistant hidden={menu} open={chat} set={talk} />
    </>
  );
}
