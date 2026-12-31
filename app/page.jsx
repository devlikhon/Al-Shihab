import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const CALL = "tel:+971506138798";
const ext = { target: "_blank", rel: "noopener noreferrer" };
const wa = (item, car = "Pajero") =>
  `https://wa.me/971554679211?text=${encodeURIComponent(`Hello Al Shihab, I need: ${item}. My ${car} year / engine: `)}`;
const waCar = (name) =>
  `https://wa.me/971554679211?text=${encodeURIComponent(`Hello Al Shihab, I am interested in: ${name}. Year / budget: `)}`;
const MAP =
  "https://www.google.com/maps/search/?api=1&query=Al+Shihab+Used+Auto+Parts+Mussafah+M-23+Abu+Dhabi";

const trading = [
  ["car-kicks", "Nissan Kicks", "GCC specs"],
  ["car-impala", "Chevrolet Impala", "US specs"],
  ["car-charger", "Dodge Charger", "US specs"],
  ["car-lexus-ls", "Lexus LS Series", "US specs"],
  ["car-lexus570-2012", "Lexus 570 (2012)", "GCC specs"],
  ["car-lexus570-new", "Lexus 570 (Newer)", "GCC specs"],
  ["car-lc-pickup", "LC Series Pick Up", "GCC specs"],
  ["car-altima", "Nissan Altima", "US specs"],
];
const parts = [
  [
    "abs-new",
    "ABS units",
    "ABS – Pricing & Warranty",
    [
      "Price varies depending on the model, with or without a switch.",
      "Minimum 7-day replacement warranty.",
      "Replacement included under warranty.",
      "Additional labour charges may apply.",
    ],
  ],
  ["booster", "Brake boosters", "Old model booster with master cylinder."],
  ["p0", "Genuine engines", "6G72 3.0L, 6G74 3.5L and 6G75 3.8L."],
  ["p1", "Transmissions", "Genuine used gearboxes, GCC spec."],
  ["p2", "Shafts", "No. 388 and 390."],
  ["p8", "Headlights", "Normal and xenon types."],
  ["tyrecover", "Rear spare tyre cover", "Old and new model."],
  ["fender", "Front fender", "LH and RH."],
];
const models = [
  ["v1", "2001 – 2006"],
  ["v2", "2007 – 2014"],
  ["v3", "2015 – 2022"],
];
const faqs = [
  ["Are the parts new?", "No. We sell genuine, original used parts."],
  [
    "Which specification do you stock?",
    "GCC specification Pajero, model years 2001 to 2022.",
  ],
  [
    "How do I check a part fits?",
    "WhatsApp us your model year, engine code and a photo of the old part.",
  ],
  [
    "Do you supply in bulk?",
    "Yes. We supply differential and ABS units wholesale, including for export to Africa, Pakistan and Bangladesh.",
  ],
];

// Shared Tailwind + daisyUI class strings
const SEC = "py-10 px-[max(5%,calc(50%_-_570px))]";
const H1 =
  "font-display font-bold leading-[1.1] text-[clamp(2.6rem,6vw,4.6rem)] mt-2 mb-4";
const H2 =
  "font-display font-bold leading-[1.1] text-[clamp(1.9rem,4vw,2.8rem)] mb-[18px]";
const H3 = "font-display font-bold leading-[1.1] text-[1.35rem] mt-2.5 mb-1";
const BTN =
  "btn h-auto min-h-0 rounded-sm border-0 border-solid px-5 py-[11px] text-[17px] font-semibold leading-[1.6] normal-case shadow-none";
const RED = `${BTN} btn-primary border-primary mt-3.5 mr-2`;
const GREEN = `${BTN} btn-accent border-accent mt-3.5 mr-2`;
const LINE = `${BTN} mt-3.5 mr-2 !border-white bg-transparent text-white`;
const GRID = "grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]";
const CARD = "card rounded-md bg-white p-3.5 text-base-100";
const CARDIMG = "h-[190px] w-full object-contain";
const HERO =
  "grid grid-cols-1 items-center gap-9 min-[761px]:grid-cols-[1fr_1.2fr]";
const YARD = "h-[380px] w-full object-cover";

const ICONS = {
  map: FaMapMarkerAlt,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
};
const ICONBTN =
  "btn btn-circle btn-accent size-7 md:size-8 border-0 border-accent shadow-none mr-3";
function IconLink({ icon, label, href, ...rest }) {
  const Icon = ICONS[icon];
  return (
    <a
      className={ICONBTN}
      href={href}
      aria-label={label}
      title={label}
      {...rest}
    >
      <Icon className="size-4 md:size-5" aria-hidden="true" />
    </a>
  );
}

export default function Page() {
  return (
    <>
      <header className="navbar sticky top-0 z-2 min-h-0 justify-between gap-3 border-b-[3px] border-accent bg-base-100 px-[5%] py-2.5">
        <a href="#top">
          <img
            src="/logo.svg"
            alt="Al Shihab Used Auto Parts"
            className="w-36.25 min-[761px]:w-45"
          />
        </a>
        <nav className="hidden gap-6 min-[761px]:flex">
          <a href="#parts">Parts</a>
          <a href="#patrol">Patrol parts</a>
          <a href="#wholesale">Wholesale</a>
          <a href="#trading">Car trading</a>
          <a href="#visit">Visit</a>
        </nav>
        <a className={`${BTN} btn-primary border-primary`} href={CALL}>
          Call 050 613 8798
        </a>
      </header>

      <main id="top">
        <section className={`${SEC} ${HERO}`}>
          <div>
            <p
              lang="ar"
              dir="rtl"
              className="text-left text-[1.3rem] text-secondary"
            >
              الشهاب لقطع غيار السيارات المستعملة
            </p>
            <h1 className={H1}>Big stock of used Pajero parts in Mussafah</h1>
            <p>
              Genuine, original GCC-spec parts for 2001–2022 models with 6G72
              (3.0L), 6G74 (3.5L) and 6G75 (3.8L) engines.
            </p>
            <a className={GREEN} href={wa("a Pajero part")} {...ext}>
              Ask for a part on WhatsApp
            </a>
            <a className={RED} href={CALL}>
              Call the shop
            </a>
          </div>

          <img
            src="/img/shop.jpg"
            alt="Al Shihab shop front in Mussafah"
            className="w-full rounded-md"
          />
        </section>

        <section className={SEC}>
          <h2 className={H2}>Find your Pajero</h2>
          <div className={GRID}>
            {models.map(([img, years]) => (
              <a
                className={CARD}
                key={img}
                href={wa(`parts for Pajero ${years}`)}
                {...ext}
              >
                <img
                  src={`/img/${img}.jpg`}
                  alt={`Pajero ${years}`}
                  loading="lazy"
                  className={CARDIMG}
                />
                <h3 className={H3}>{years}</h3>
              </a>
            ))}
          </div>
        </section>

        <section
          id="parts"
          className={`${SEC} bg-neutral text-neutral-content`}
        >
          <h2 className={H2}>Pajero parts we focus on</h2>
          <div className={GRID}>
            {parts.map(([img, name, text, points]) => (
              <article className={CARD} key={img}>
                <img
                  src={`/img/${img}.jpg`}
                  alt={name}
                  loading="lazy"
                  className={CARDIMG}
                />
                <h3 className={H3}>{name}</h3>
                <p>{text}</p>
                {points && (
                  <ul className="list-disc pl-5">
                    {points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
                <a className={`${RED} self-start`} href={wa(name)} {...ext}>
                  Check availability
                </a>
              </article>
            ))}
          </div>
          <p className="mt-4.5">
            Need another Pajero part? Send us a photo on{" "}
            <a className="underline" href={wa("another Pajero part")} {...ext}>
              WhatsApp
            </a>
            .
          </p>
        </section>

        <section id="patrol" className={SEC}>
          <h2 className={H2}>Nissan Patrol VTC | Super Safari</h2>
          <div className="flex flex-col items-start gap-9 min-[1200px]:flex-row min-[1200px]:items-center">
            <div className="grid w-full lg:max-w-202.5 shrink-0 grid-cols-[1.56fr_0.66fr] gap-3">
              <img
                src="/img/patrol-rear.jpg"
                alt="Nissan Patrol Super Safari rear view"
                loading="lazy"
                className="h-auto w-full rounded-md"
              />
              <img
                src="/img/patrol-cover.jpg"
                alt="Super Safari rear spare tyre cover"
                loading="lazy"
                className="h-auto w-full rounded-md"
              />
            </div>
            <div className="w-full">
              <p>Multiple units in stock:</p>
              <ul className="list-disc pl-8">
                <li>Rear spare tyre covers</li>
                <li>Front bumpers</li>
                <li>Rear bumpers</li>
              </ul>
              <a
                className={GREEN}
                href={wa("Nissan Patrol VTC / Super Safari parts", "Patrol")}
                {...ext}
              >
                Ask about Patrol parts
              </a>
            </div>
          </div>
        </section>

        <section id="wholesale" className={`${SEC} bg-primary`}>
          <h2 className={H2}>Wholesale differential and ABS units</h2>
          <p>
            Bulk quantities of used Mitsubishi Pajero differentials and ABS
            units at wholesale prices, with export to Africa, Pakistan and
            Bangladesh.
          </p>
          <a
            className={GREEN}
            href={wa(
              "a wholesale quote (items, quantity, destination country)",
            )}
            {...ext}
          >
            Request a wholesale quote
          </a>
        </section>

        <section className={SEC}>
          <h2 className={H2}>Inside our yard</h2>
          <div className={GRID}>
            <img
              src="/img/y1.jpg"
              alt="Pajeros and parts in the Al Shihab yard"
              loading="lazy"
              className={YARD}
            />
            <img
              src="/img/y3.jpg"
              alt="Pajero being dismantled for parts"
              loading="lazy"
              className={YARD}
            />
          </div>
          <h2 className={`${H2} mt-8`}>How to order</h2>
          <ol className="list-decimal pl-5">
            <li>
              Send your model year, engine code and a photo of the old part.
            </li>
            <li>We confirm availability and price.</li>
            <li>
              Collect from Mussafah, or discuss delivery and export with us.
            </li>
          </ol>
          <h2 className={`${H2} mt-8`}>Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b border-white/25 py-3">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section
          id="trading"
          className={`${SEC} bg-neutral text-neutral-content`}
        >
          <h2 className={H2}>What Al Shihab does</h2>
          <p>
            Al Shihab Used Auto Parts &amp; Trading, Mussafah M-23, Abu Dhabi.
            Since 1990.
          </p>
          <div className={`${GRID} mt-4.5`}>
            <article className={CARD}>
              <h3 className={H3}>Used auto parts</h3>
              <p>Engine, transmission, differential, ABS and body parts.</p>
              <ul className="list-disc pl-5">
                <li>Now focusing on Mitsubishi Pajero (2001–2022, GCC spec)</li>
                <li>Next: Nissan Patrol (VTC)</li>
                <li>Also Nativa (2005–2008) and Lexus</li>
              </ul>
              <a
                className={`${RED} self-start`}
                href={wa("a spare part")}
                {...ext}
              >
                Ask for a part
              </a>
            </article>
            <article className={CARD}>
              <h3 className={H3}>Auto trading</h3>
              <p>Buy, sell, import and on-demand vehicles.</p>
              <ul className="list-disc pl-5">
                <li>Tell us the model, year and budget</li>
                <li>GCC and US specs on query</li>
                <li>Direct or on-demand import</li>
              </ul>
              <a
                className={`${RED} self-start`}
                href={waCar("a vehicle (model, year, budget)")}
                {...ext}
              >
                Ask about a car
              </a>
            </article>
          </div>
          <h2 className={`${H2} mt-8`}>
            Trading &amp; sales (on demand / query)
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4.5">
            {trading.map(([img, name, spec]) => (
              <a className={CARD} key={img} href={waCar(name)} {...ext}>
                <img
                  src={`/img/${img}.jpg`}
                  alt={name}
                  loading="lazy"
                  className="h-35 w-full object-contain"
                />
                <h3 className={H3}>{name}</h3>
                <span
                  className={`badge border-0 text-white ${spec.startsWith("GCC") ? "bg-primary" : "bg-base-100"}`}
                >
                  {spec}
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4.5">
            Do not see your car? Message us on{" "}
            <a
              className="underline"
              href={waCar("a vehicle (model, year, budget)")}
              {...ext}
            >
              WhatsApp
            </a>{" "}
            and we will find it for you.
          </p>
        </section>
      </main>

      <footer id="visit" className={`${SEC} border-t-[3px] border-accent`}>
        <a href="#top">
          <img
            src="/logo.svg"
            alt="Al Shihab Used Auto Parts"
            className="w-50"
          />
        </a>

        <p>Plot 50, Mussafah M-23, Abu Dhabi, UAE. P.O. Box 91237</p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span>
            24/7 hotline{" "}
            <a className="underline" href={CALL}>
              050 613 8798
            </a>
          </span>
          <span className="inline-flex items-center">
            <IconLink
              icon="whatsapp"
              label="WhatsApp"
              href={wa("a Pajero part")}
              {...ext}
            />
            <a className="underline" href={wa("a Pajero part")} {...ext}>
              055 467 9211
            </a>
          </span>
        </p>
        <p className="mt-3 flex">
          <IconLink icon="map" label="Get directions" href={MAP} {...ext} />
          <IconLink
            icon="facebook"
            label="Facebook"
            href="https://www.facebook.com/profile.php?id=100090146112090"
            {...ext}
          />
          <IconLink
            icon="instagram"
            label="Instagram"
            href="https://www.instagram.com/alshihabauto/"
            {...ext}
          />
        </p>
        <small className="text-[80%]">
          Independent used-parts seller and car trader. Not affiliated with
          Mitsubishi Motors or Nissan.
        </small>
      </footer>
      <a
        className="btn btn-circle btn-accent fixed right-4 bottom-4 z-3 size-10 md:size-12 border-0 border-accent shadow-[0_4px_14px_#0006]"
        href={wa("a Pajero part")}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        {...ext}
      >
        <FaWhatsapp className="size-6 md:size-7" aria-hidden="true" />
      </a>
    </>
  );
}
