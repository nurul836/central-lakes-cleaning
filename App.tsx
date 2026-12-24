import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Phone,
  ChevronDown,
  Menu,
  X,
  HouseHeart,
  MessagesSquare,
  Sparkles,
  ShieldCheck,
  Check,
  Plus,
  Star,
  Mail,
} from "lucide-react";
import {
  business as b,
  services as s,
  areas,
  articles,
  main,
  pages,
  towns,
} from "./data.ts";
import { Quote } from "./Quote";
type Item = (typeof main)[number];
type Children = React.ReactNode;
const href = (path: string) =>
  path
    ? path.includes(":") || path.startsWith("#")
      ? path
      : path.split("?")[0] +
        "/" +
        (path.includes("?") ? "?" + path.split("?")[1] : "")
    : "./";
function Link({
  to,
  children,
  cls = "",
}: {
  to: string;
  children: Children;
  cls?: string;
}) {
  return (
    <a
      className={cls}
      href={href(to)}
      {...(to.startsWith("https")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}
function Btn({
  to = "quote",
  children = "Get a Free Quote",
  light = false,
}: {
  to?: string;
  children?: Children;
  light?: boolean;
}) {
  return (
    <Link cls={"btn " + (light ? "outlineBtn" : "")} to={to}>
      {children}
      {to.startsWith("tel") ? (
        <Phone size={17} />
      ) : to.startsWith("http") ? (
        <ArrowUpRight size={18} />
      ) : (
        <ArrowRight size={18} />
      )}
    </Link>
  );
}
function Logo() {
  return (
    <Link to="" cls="logo">
      <svg
        width="58"
        height="48"
        viewBox="0 0 66 52"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M2 33 21 12l7 8L39 6l24 27M17 32l11-12m-6 7 8-3 4 3 5-10 7 5M4 37q10-4 24 0t33 0M12 43q9-3 19 0t22 0M24 48l12 2" />
        <path
          fill="currentColor"
          stroke="none"
          d="M54 1q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M12 4q0 5 5 6-5 1-5 6-1-5-5-6 4-1 5-6"
        />
      </svg>
      <span>
        Central Lakes<small>Cleaning</small>
      </span>
    </Link>
  );
}
const nav = [
  ["", "Home"],
  ["about", "About"],
  ["services", "Services"],
  ["service-areas", "Service Areas"],
  ["gift-vouchers", "Gift Vouchers"],
  ["blog", "Blog"],
  ["contact", "Contact"],
];
function Header({ path }: { path: string }) {
  const [open, set] = useState(false),
    [drop, show] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          show(false);
          set(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          show(false);
          set(false);
        }
      }}
    >
      <div className="bar">
        <Logo />
        <nav className={open ? "visibleNav" : ""}>
          {nav.map(([to, label]) =>
            to === "services" ? (
              <div key={to} className="relative">
                <button aria-expanded={drop} onClick={() => show(!drop)}>
                  Services <ChevronDown size={15} />
                </button>
                {drop && (
                  <div className="drop">
                    <Link to="services">All services</Link>
                    {s.map((x) => (
                      <Link key={x.path} to={x.path}>
                        {x.title}
                      </Link>
                    ))}
                    <Link to="last-minute-cleaning">Last-minute cleaning</Link>
                  </div>
                )}
              </div>
            ) : (
              <Link key={to} to={to} cls={path === to ? "active" : ""}>
                {label}
              </Link>
            ),
          )}
          <Link cls="mobileOnly" to={b.tel}>
            Call {b.phone}
          </Link>
        </nav>
        <div className="flex items-center gap-6">
          <Link cls="call" to={b.tel}>
            <Phone size={17} />
            {b.phone}
          </Link>
          <Btn to="book-now">Book Now</Btn>
          <button
            className="mobileOnly"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
const alt: Record<string, string> = {
  lake: "Lone willow in Lake Wānaka beneath the mountains",
  hero: "Sunlit living room overlooking the lake and mountains",
  home: "Polished stone island in a timber kitchen",
  bath: "Clean bath and vanity beside a picture window",
  stay: "Fresh sheets in a lakeside holiday bedroom",
  move: "Empty living room ready for moving day",
  build: "New timber home beneath the mountains",
  office: "Bright office with tidy desks",
  tidy: "Organised shelving and neatly hung clothes",
  care: "Cleaner wiping a kitchen bench",
};
function Pic({ pic, eager = false }: { pic: string; eager?: boolean }) {
  const image = (
    <img
      src={pic + ".webp"}
      alt={alt[pic]}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
  return pic === "hero" ? (
    <picture className="contents">
      <source media="(max-width: 740px)" srcSet="hero-mobile.webp" />
      {image}
    </picture>
  ) : image;
}
function Label({ children }: { children: Children }) {
  return <div className="label">{children}</div>;
}
function Stars() {
  return (
    <span className="flex gap-1 text-[#ffbc43]" role="img" aria-label="Five stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={17} fill="currentColor" />
      ))}
    </span>
  );
}
function Hero() {
  const [i, set] = useState(0);
  return (
    <>
      <section className="hero">
        <div className="back" key={i}>
          <Pic pic={["hero", "home", "stay"][i]} eager />
        </div>
        <div className="wrap relative">
          <Label>
            <MapPin size={17} /> Wānaka, New Zealand
          </Label>
          <h1>
            A beautifully clean
            <br />
            space. More time
            <br />
            <em>for what matters.</em>
          </h1>
          <p>
            Local, professional cleaning for homes, workplaces and holiday
            properties in Wānaka and surrounds.
          </p>
          <div className="actions">
            <Btn />
            <Btn light to="services">
              Explore Our Services
            </Btn>
          </div>
          <a className="rating" href="#reviews">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23 12.3q0-1-.2-2H12v4.4h6.2q-.5 2-2.3 3.3v3h3.8q3.3-3.1 3.3-8.7"
              />
              <path
                fill="#34A853"
                d="M12 23.5q4.6 0 7.7-2.5l-3.8-3a7 7 0 0 1-10.4-3.8H1.6v3A11.5 11.5 0 0 0 12 23.5"
              />
              <path
                fill="#FBBC05"
                d="M5.5 14.2q-.7-2.2 0-4.4v-3H1.6q-2.4 5.2 0 10.4z"
              />
              <path
                fill="#EA4335"
                d="M5.5 9.8a7 7 0 0 1 11.1-3.1L20 3.4Q16.8.5 12 .5A11.5 11.5 0 0 0 1.6 6.8z"
              />
            </svg>
            <Stars />
            <strong>5.0</strong>
            <span>25 Google reviews</span>
          </a>
        </div>
        <div className="slider">
          <span>0{i + 1}</span>
          <i />
          03
          {[-1, 1].map((n) => (
            <button
              key={n}
              aria-label={n < 0 ? "Previous photo" : "Next photo"}
              onClick={() => set((i + n + 3) % 3)}
            >
              {n < 0 ? <ArrowLeft /> : <ArrowRight />}
            </button>
          ))}
        </div>
      </section>
      <Highlights />
    </>
  );
}
function Highlights() {
  return (
    <div className="highlights">
      <div className="wrap">
        {[HouseHeart, ShieldCheck, MessagesSquare, Sparkles].map((Icon, i) => (
          <div key={i}>
            <Icon />
            <div>
              <strong>
                {
                  [
                    "Locally owned",
                    "10+ years’ experience",
                    "Clear communication",
                    "Attention to detail",
                  ][i]
                }
              </strong>
              <small>
                {
                  [
                    "Based in Wānaka",
                    "In hospitality & property care",
                    "From quote to completion",
                    "Checklists for every clean",
                  ][i]
                }
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function Section({
  title,
  label,
  children,
  cls = "",
}: {
  title: string;
  label?: string;
  children?: Children;
  cls?: string;
}) {
  return (
    <section className={"wrap section " + cls}>
      {label && <Label>{label}</Label>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}
function Cards({ items, wide = false }: { items: Item[]; wide?: boolean }) {
  return (
    <div className={"cards " + (wide ? "wide" : "")}>
      {items.map((x) => (
        <Link key={x.path} to={x.path}>
          <div className="crop">
            <Pic pic={x.pic} />
          </div>
          <h3>
            {x.title}
            <ArrowUpRight />
          </h3>
          <p>{x.desc}</p>
        </Link>
      ))}
    </div>
  );
}
function Grid() {
  return (
    <Section label="Our services" title="Care for every space.">
      <Cards wide items={s} />
      <div className="last">
        <h3>Need a clean sooner?</h3>
        <Link to="last-minute-cleaning" cls="textlink">
          Last-minute openings <ArrowUpRight />
        </Link>
      </div>
    </Section>
  );
}
function Feature({
  pic,
  label,
  title,
  children,
  flip = false,
}: {
  pic: string;
  label: string;
  title: string;
  children: Children;
  flip?: boolean;
}) {
  return (
    <section className={"feature " + (flip ? "flip" : "")}>
      <Pic pic={pic} />
      <div>
        <Label>{label}</Label>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
function About() {
  return (
    <Feature pic="care" label="Our story" title="A little local knowledge.">
      <p>
        Our roots are in Wānaka hospitality, accommodation and property
        management. Over a decade in those roles taught us how much the little
        things matter, from a spotless shower screen to a quick update when the
        house is ready.
      </p>
      <Btn to="about">More About Us</Btn>
    </Feature>
  );
}
function FAQ({
  items,
  title = "Frequently asked questions",
}: {
  items: string[][];
  title?: string;
}) {
  return (
    <Section title={title} cls="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={19} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </Section>
  );
}
const common = [
  ["Where do you clean?", "We serve Wānaka, Albert Town, Hāwea and Luggate."],
  [
    "How do you estimate the cost?",
    "We look at size, condition and your priorities. We may visit first for more detailed work. Call " +
      b.phone +
      " for a free estimate.",
  ],
  ["Is there a minimum booking?", "Yes, the minimum booking is two hours."],
  [
    "How do I reserve a date?",
    "Choose Book Now to request a date through Jotform. We’ll confirm the details and any applicable reservation deposit after reviewing the request.",
  ],
  [
    "Can I set up regular cleaning?",
    "Yes. We offer weekly and fortnightly home visits, plus regular workplace cleaning including after hours.",
  ],
];
function Why() {
  return (
    <Feature
      flip
      pic="bath"
      label="Our satisfaction promise"
      title="The details are on us."
    >
      <p>
        We agree on your priorities, follow a checklist and keep you updated
        with photos. If something needs attention, please tell us. We take
        concerns seriously and work to address them fairly and promptly.
      </p>
      <Btn to="contact">Talk to us</Btn>
    </Feature>
  );
}
function Steps({
  step = "Tell us about your space and preferred dates.",
}: {
  step?: string;
}) {
  return (
    <Section title="How it works" cls="steps">
      <div>
        {[
          "Request a quote",
          "Tailor the plan",
          "Set a date",
          "Enjoy your space",
        ].map((t, i) => (
          <div key={t}>
            <Label>0{i + 1}</Label>
            <h3>{t}</h3>
            <p>
              {
                [
                  step,
                  "We agree on priorities and estimate the work.",
                  "We confirm timing, access and any deposit.",
                  "We follow the checklist and update you after the clean.",
                ][i]
              }
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
const reviews = [
  [
    "Emma Bryant",
    "The team do an amazing job of our weekly clean of our house.",
  ],
  [
    "Ashlee",
    "Kenya and her team did a deep clean at a 6 bedroom home for end of tenancy and the house was spotless.",
  ],
  [
    "Henry Wong",
    "As out of towners we rely on strong management, quality and timeliness as key to success for our paid guests.",
  ],
  [
    "Scotty Mayes",
    "Amazing service, consistently high standard with all the nice small touches too.",
  ],
  [
    "Victoria Saunders",
    "Excellent clean and excellent communication! Will be using again.",
  ],
];
function Reviews({ start = 0 }) {
  let [i, set] = useState(start);
  return (
    <section className="reviews" id="reviews">
      <Stars />
      <blockquote aria-live="polite">“{reviews[i][1]}”</blockquote>
      <strong>{reviews[i][0]}</strong> · Google review
      <div className="flex justify-center gap-3 mt-7">
        {reviews.map(([name], j) => (
          <button
            aria-label={"Read review by " + name}
            aria-pressed={i === j}
            key={name}
            onClick={() => set(j)}
          />
        ))}
      </div>
    </section>
  );
}
function Locations() {
  return (
    <Feature pic="lake" label="Service areas" title="Around the lakes.">
      {areas.map((x, i) => (
        <Link cls="row" key={x.path} to={x.path}>
          {towns[i]}
          <ArrowUpRight />
        </Link>
      ))}
    </Feature>
  );
}
function Voucher({ hours = 3 }) {
  return (
    <div className="voucher">
      <Logo />
      <p>Gift voucher</p>
      <strong>{hours} hours</strong>
      <small>Residential cleaning · Wānaka</small>
    </div>
  );
}
function Home() {
  return (
    <>
      <Hero />
      <Grid />
      <About />
      <FAQ
        title="Who we work with"
        items={[
          [
            "Homeowners",
            "Choose a routine clean, a seasonal reset or help organising cupboards after a move.",
          ],
          [
            "Airbnb hosts",
            "We change the beds and restock guest essentials between stays.",
          ],
          [
            "Property managers",
            "Plan a full clean around inspection and key handover. We report issues and share updates.",
          ],
          [
            "Businesses",
            "Schedule the team before opening or after closing to keep shared spaces ready for work.",
          ],
          [
            "Builders and renovators",
            "We clear fine dust from joinery, tracks and floors before the final walk-through.",
          ],
        ]}
      />
      <Why />
      <Steps />
      <Feature
        pic="stay"
        label="Airbnb & holiday homes"
        title="Ready for the next arrival."
      >
        <p>
          Between check-out and the next guest, we change linen, restock
          supplies and report any damage. You’ll know how the house looks, even
          from miles away.
        </p>
        <Btn to={s[3].path}>Explore holiday cleaning</Btn>
      </Feature>
      <Reviews />
      <Locations />
      <section className="wrap section gift">
        <Voucher />
        <div>
          <Label>Gift vouchers</Label>
          <h2>Give the gift of time.</h2>
          <p>
            Three or six hours of home cleaning for a new parent, a new
            neighbour or someone who deserves a break.
          </p>
          <Btn to="gift-vouchers">Explore Gift Vouchers</Btn>
        </div>
      </section>
      <FAQ items={common} />
      <Section title="Latest articles" label="Cleaning notes">
        <Cards items={articles.slice(0, 3)} />
      </Section>
    </>
  );
}
function Contact() {
  return (
    <div className="contact">
      <Link to={b.tel}>
        <Phone />
        {b.phone}
      </Link>
      <Link to={"mailto:" + b.email}>
        <Mail />
        {b.email}
      </Link>
      <Link to={b.instagram}>
        Instagram @clcwanaka <ArrowUpRight />
      </Link>
    </div>
  );
}
function Inner({ page }: { page: Item }) {
  const { path, title, desc, pic } = page,
    svc = s.find((x) => x.path === path),
    post = articles.find((x) => x.path === path),
    area = areas.indexOf(page);
  const parent = svc
    ? main[2]
    : post
      ? main[8]
      : area >= 0
        ? main[3]
        : path === "jobs/cleaner"
          ? main[6]
          : null;
  let quote =
    "quote" + (svc ? "?service=" + path : area >= 0 ? "?area=" + area : "");
  return (
    <>
      <section className={"intro " + (path === "quote" ? "compact" : "")}>
        <div>
          <nav aria-label="Breadcrumb">
            <Link to="">Home</Link> /{" "}
            {parent && (
              <>
                <Link to={parent.path}>{parent.title}</Link> /{" "}
              </>
            )}
            {title}
          </nav>
          <h1>{title}</h1>
          <p>{desc}</p>
          {path === "contact" && <Contact />}
          {(svc || area >= 0 || path === "contact" || path === "about") && (
            <div className="actions">
              <Btn to={quote} />
              <Btn light to="book-now">
                Book Now
              </Btn>
            </div>
          )}
          {path === "book-now" && (
            <>
              <p className="mt-4">
                This opens the live booking form. Only submit it if you wish to
                request a real clean.
              </p>
              <Btn to={b.booking}>Continue to Jotform</Btn>
            </>
          )}
          {path === "last-minute-cleaning" && (
            <div className="actions">
              <Btn to={b.spots}>Check openings</Btn>
              <Btn light to={b.tel}>
                Call Us
              </Btn>
            </div>
          )}
        </div>
        {path !== "quote" && <Pic pic={pic} eager />}
      </section>
      {svc && (
        <>
          <Section title={svc.who} label="Who it’s for" cls="service">
            <p>{svc.why}</p>
            <h3>What we can include</h3>
            {svc.list.split("|").map((t) => (
              <div className="row" key={t}>
                <Check />
                {t}
              </div>
            ))}
          </Section>
          <div className="pale">
            <Steps step={svc.step} />
          </div>
          <Reviews start={[0, 1, 1, 2, 4, 3, 3][s.indexOf(svc)]} />
          <FAQ items={[[svc.q, svc.a], common[1], common[3]]} />
          <Section title="Related services">
            <Cards
              items={[
                [1, 6],
                [0, 2],
                [1, 5],
                [0, 6],
                [5, 1],
                [2, 1],
                [0, 3],
              ][s.indexOf(svc)].map((i) => s[i])}
            />
          </Section>
        </>
      )}
      {area >= 0 && (
        <>
          <Section
            title={"Cleaning in " + towns[area]}
            label="Explore services"
          >
            <Cards
              items={[
                [0, 3],
                [2, 6],
                [3, 1],
                [5, 0],
              ][area].map((i) => s[i])}
            />
            <Btn to="services">All services</Btn>
          </Section>
          <Steps />
          <Reviews start={area === 2 ? 2 : 0} />
          <Locations />
        </>
      )}
      {post && (
        <article className="wrap section prose">
          {post.body.map((line, i) =>
            i % 2 ? <p key={i}>{line}</p> : <h2 key={i}>{line}</h2>,
          )}
          <Btn to={s[post.service].path}>{s[post.service].title}</Btn>
          <Link cls="row mt-12" to="blog">
            Back to all articles <ArrowRight />
          </Link>
        </article>
      )}
      {path === "quote" && <Quote />}
      {path === "blog" && (
        <Section title="From the journal">
          <Cards items={articles} />
        </Section>
      )}
      {path === "services" && (
        <>
          <Grid />
          <Steps />
          <FAQ items={common} />
        </>
      )}
      {path === "service-areas" && (
        <>
          <Locations />
          <Section title="Find a service">
            <Cards items={s.slice(0, 3)} />
            <Btn to="services">All services</Btn>
          </Section>
        </>
      )}
      {path === "about" && (
        <>
          <Highlights />
          <Section title="From check-out to check-in" cls="prose">
            <p>
              Working in accommodation taught us to see a room through the eyes
              of the next person to walk in. Fresh sheets, a clean sink and
              cupboards ready to use make a difference long before anyone
              notices the checklist behind them.
            </p>
            <p>
              We bring that same routine to family homes, building handovers and
              offices. We listen first, agree on a plan and keep in touch so you
              know what’s been done.
            </p>
          </Section>
          <Why />
          <Steps />
          <Reviews />
        </>
      )}
      {path === "gift-vouchers" && (
        <>
          <Section title="Choose your gift">
            <div className="options">
              {[3, 6].map((h) => (
                <div key={h}>
                  <Voucher hours={h} />
                  <h3>
                    {h === 3 ? "One cleaner" : "Two cleaners"} for three hours
                  </h3>
                  <p>
                    {h} total cleaning hours. Purchases are disabled in this
                    preview.
                  </p>
                  <Btn to="contact">Enquire about {h} hours</Btn>
                </div>
              ))}
            </div>
          </Section>
          <FAQ
            title="Using your voucher"
            items={[
              [
                "How will I receive it?",
                "After payment, the team will contact you to arrange your personalised voucher.",
              ],
              [
                "When can it be used?",
                "Vouchers are valid for three years from purchase. Call to arrange a date, subject to availability.",
              ],
              [
                "Are there any extra costs?",
                "Travel fees and extra cleaning time may apply. Please check with us when arranging the visit.",
              ],
              common[0],
            ]}
          />
        </>
      )}
      {path === "jobs" && (
        <Section title="Current listing">
          <Link cls="row" to="jobs/cleaner">
            Cleaner · Casual · Wānaka <ArrowRight />
          </Link>
          <p>
            For other opportunities,{" "}
            <a
              className="textlink"
              href="mailto:recruitment@centrallakescleaning.co.nz"
            >
              email recruitment
            </a>
            .
          </p>
        </Section>
      )}
      {path === "jobs/cleaner" && (
        <Section title="About the role" cls="prose">
          <p>
            Work across residential homes, offices, holiday rentals,
            end-of-tenancy cleans and new builds. You’ll travel between
            properties and work independently to a checklist.
          </p>
          <h2>What you’ll need</h2>
          <p>
            A driver licence and reliable car are essential. We look for good
            time management, clear communication and an eye for detail. Previous
            housekeeping experience is helpful but optional.
          </p>
          <p>Our live application form may require a Google sign-in.</p>
          <Btn to={b.apply}>Apply on Google Forms</Btn>
        </Section>
      )}
      {["book-now", "last-minute-cleaning", "contact"].includes(path) && (
        <>
          <Steps />
          <FAQ items={common} />
        </>
      )}
      {path === "privacy" && (
        <Section title="Client preview" cls="prose">
          <p>
            The quote form validates information in your browser. It does not
            send or save your entries. Use sample details when testing. Hosting
            providers may process connection information when serving these
            pages.
          </p>
          <h2>External services</h2>
          <p>
            Booking opens Jotform, job applications open Google Forms and the
            short-notice calendar is hosted on Claude. Their privacy terms apply
            when you follow those links. Phone and email links open your
            device’s apps.
          </p>
          <h2>Reservations and gifts</h2>
          <p>
            Cleaning requests are subject to confirmation and a reservation
            deposit may apply. Stripe purchases are disabled here. For questions
            about your details or booking, contact the team.
          </p>
          <Contact />
        </Section>
      )}
    </>
  );
}
function Footer({ path }: { path: string }) {
  return (
    <>
      {path !== "quote" && (
        <section className="cta">
          <h2>Let us take care of the cleaning.</h2>
          <div className="actions justify-center">
            <Btn
              to={
                "quote" +
                (s.some((x) => x.path === path) ? "?service=" + path : "")
              }
            />
            <Btn to={b.tel} light>
              Call Us
            </Btn>
          </div>
        </section>
      )}
      <footer className="wrap">
        <div>
          <Logo />
          <p>
            Locally owned home, holiday and workplace cleaning in Wānaka, Otago
            9305.
          </p>
          <Contact />
        </div>
        <div>
          <strong>Explore</strong>
          {[
            ...nav,
            ["jobs", "Careers"],
            ["last-minute-cleaning", "Last-minute cleaning"],
          ].map(([to, t]) => (
            <Link key={to} to={to}>
              {t}
            </Link>
          ))}
        </div>
        <div>
          <strong>Services</strong>
          {s.map((x) => (
            <Link key={x.path} to={x.path}>
              {x.title}
            </Link>
          ))}
        </div>
        <div>
          <strong>Service areas</strong>
          {areas.map((x, i) => (
            <Link key={x.path} to={x.path}>
              {towns[i]}
            </Link>
          ))}
          <Btn to="book-now">Book Now</Btn>
        </div>
        <aside>
          © 2026 Central Lakes Cleaning{" "}
          <Link to="privacy">Privacy & booking information</Link>
        </aside>
      </footer>
    </>
  );
}
export function App({ path }: { path: string }) {
  const page = pages.find((x) => x.path === path);
  useEffect(() => {
    if (page) document.title = page.title + " | " + b.name;
  }, [page]);
  return (
    <>
      <Header path={path} />
      <main>
        {!path ? (
          <Home />
        ) : page ? (
          <Inner page={page} />
        ) : (
          <Section title="Page not found">
            <Btn to="">Home</Btn>
          </Section>
        )}
      </main>
      <Footer path={path} />
    </>
  );
}
