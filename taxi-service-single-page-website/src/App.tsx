import { useMemo, useState, type FormEvent } from "react";

const heroImage =
  "https://images.pexels.com/photos/5835023/pexels-photo-5835023.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800";

// Mobile-optimized hero: portrait crop, smaller file for fast loading on phones.
const heroImageSm =
  "https://images.pexels.com/photos/5835023/pexels-photo-5835023.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=600";

// Dispatch WhatsApp — international format, no + or spaces.
const dispatchWhatsAppNumber = "919444473893";
const dispatchPhoneDisplay = "+91 94444 73893";
const dispatchPhoneTel = "+919444473893";

const brandName = "BK Tourism & Travels";
const brandShort = "BK Travels";

function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-label="BK Tourism & Travels logo"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer amber badge */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#fbbf24" />
      {/* Inner dark panel */}
      <rect x="5" y="5" width="54" height="54" rx="13" fill="#09090b" />
      {/* Compass/travel star at top */}
      <path
        d="M32 10 L33.6 14.4 L38 16 L33.6 17.6 L32 22 L30.4 17.6 L26 16 L30.4 14.4 Z"
        fill="#fbbf24"
      />
      {/* BK monogram */}
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontWeight="900"
        fontSize="20"
        fill="#fbbf24"
        letterSpacing="-1"
      >
        BK
      </text>
      {/* Road swoosh */}
      <path
        d="M 14 50 Q 32 54 50 50"
        stroke="#fbbf24"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Road lane dashes */}
      <path
        d="M 22 51.5 L 26 51.5 M 30 51.5 L 34 51.5 M 38 51.5 L 42 51.5"
        stroke="#09090b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const vehiclePrices = {
  Standard: 24,
  Premium: 38,
  Van: 52,
};

const serviceRows = [
  {
    title: "Airport transfers",
    description: "Fixed-rate rides with flight-aware pickup timing.",
  },
  {
    title: "City trips",
    description: "Quick point-to-point service for work, errands, and nights out.",
  },
  {
    title: "Hourly hire",
    description: "Keep a professional driver nearby for meetings or events.",
  },
];

const steps = [
  "Enter your pickup and destination.",
  "Choose the vehicle that fits your trip.",
  "Get a confirmation and meet your driver on time.",
];

type BookingSummary = {
  name: string;
  phone: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  vehicle: keyof typeof vehiclePrices;
  passengers: number;
  bags: number;
  estimate: number;
  whatsappUrl: string;
};

type BookingInput = {
  name: string;
  phone: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  vehicle: keyof typeof vehiclePrices;
  passengers: number;
  bags: number;
  estimate: number;
};

function createWhatsAppBookingUrl(booking: BookingInput) {
  const message = [
    "🚖 New taxi booking",
    "",
    `Name: ${booking.name}`,
    `WhatsApp / Phone: ${booking.phone}`,
    "",
    `📍 Pickup: ${booking.pickup}`,
    `🏁 Destination: ${booking.destination}`,
    `📅 Date: ${booking.date}`,
    `⏰ Time: ${booking.time}`,
    `🚗 Vehicle: ${booking.vehicle}`,
    `👥 Passengers: ${booking.passengers}`,
    `🧳 Bags: ${booking.bags}`,
    "",
    "Please reply to my WhatsApp above with driver name, car number and pickup confirmation. Thank you!",
  ].join("\n");

  return `https://wa.me/${dispatchWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [booking, setBooking] = useState<BookingSummary | null>(null);
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const fieldClass =
    "h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-base font-medium outline-none transition placeholder:text-zinc-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-200/60 sm:h-auto sm:rounded-2xl sm:py-4";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const vehicle = (form.get("vehicle") as keyof typeof vehiclePrices) || "Standard";
    const bags = Number(form.get("bags") || 0);
    const passengers = Number(form.get("passengers") || 1);
    const estimate = vehiclePrices[vehicle] + bags * 3 + Math.max(passengers - 1, 0) * 4;
    const bookingDetails = {
      name: String(form.get("name") || "Guest"),
      phone: String(form.get("phone") || "Not provided"),
      pickup: String(form.get("pickup") || "your pickup point"),
      destination: String(form.get("destination") || "your destination"),
      date: String(form.get("date") || "today"),
      time: String(form.get("time") || "as soon as possible"),
      vehicle,
      passengers,
      bags,
      estimate,
    };
    const whatsappUrl = createWhatsAppBookingUrl(bookingDetails);

    setBooking({
      ...bookingDetails,
      whatsappUrl,
    });

    // Open WhatsApp with the pre-filled booking message to dispatch.
    try {
      const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      // If popup was blocked, the user can still click the button in the confirmation card
      if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
        console.warn("WhatsApp popup may have been blocked. User can click the button manually.");
      }
    } catch (error) {
      console.error("Failed to open WhatsApp:", error);
    }
  }

  return (
    <main className="min-h-screen bg-[#fbf7ef] pb-20 text-zinc-950 selection:bg-amber-300 selection:text-zinc-950 sm:pb-0">
      <section className="relative flex min-h-screen overflow-hidden bg-zinc-950 text-white">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroImageSm} />
          <img
            src={heroImage}
            alt="Professional taxi driver waiting beside a yellow cab"
            className="taxi-hero-image absolute inset-0 h-full w-full object-cover object-center opacity-90 sm:opacity-95 sm:object-left"
            loading="eager"
            fetchPriority="high"
            onError={(e) => {
              // Fallback: hide the image if it fails to load, gradient will show
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </picture>
        {/* Keep left side dark for text contrast, let the right side show the image clearly */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/55 via-zinc-950/35 to-zinc-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/55 to-zinc-950/10 sm:via-zinc-950/35 sm:to-transparent" />
        <div className="absolute inset-x-0 top-0 z-20">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-10">
            <a href="#top" className="flex items-center gap-2.5 text-zinc-950 transition hover:opacity-90">
              <LogoMark size={40} />
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="text-sm font-black tracking-tight text-amber-300 sm:text-base">{brandShort}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/60">Tourism & Travels</span>
              </span>
              <span className="text-base font-black tracking-tight text-amber-300 sm:hidden">{brandShort}</span>
            </a>
            <div className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
              <a className="transition hover:text-amber-200" href="#book">
                Book
              </a>
              <a className="transition hover:text-amber-200" href="#service">
                Service
              </a>
              <a className="transition hover:text-amber-200" href="#contact">
                Contact
              </a>
            </div>
            <a
              href={`tel:${dispatchPhoneTel}`}
              className="flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2.5 text-sm font-black text-zinc-950 transition hover:bg-white sm:px-5"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.24 1.05z" />
              </svg>
              <span className="hidden sm:inline">Call Now</span>
              <span className="sm:hidden">Call</span>
            </a>
          </nav>
        </div>

        <div id="top" className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-4 pb-32 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-10">
          <div className="max-w-3xl">
            <p className="taxi-reveal inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-amber-200 sm:px-4 sm:text-xs sm:tracking-[0.25em]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" />
              24/7 Dispatch • Local Drivers
            </p>
            <h1 className="taxi-reveal taxi-delay-1 mt-5 max-w-2xl text-[2.1rem] font-black leading-[1.05] tracking-tight sm:mt-7 sm:text-6xl lg:text-7xl">
              Book a clean, reliable ride in minutes.
            </h1>
            <p className="taxi-reveal taxi-delay-2 mt-4 max-w-xl text-base leading-7 text-white/85 sm:mt-6 sm:text-lg sm:leading-8 lg:text-xl">
              Online taxi booking for airport runs, city trips, and scheduled pickups with local drivers available day and night.
            </p>
            <div className="taxi-reveal taxi-delay-3 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <a
                href="#book"
                className="taxi-button inline-flex h-14 items-center justify-center rounded-full bg-amber-300 px-6 text-base font-black text-zinc-950 transition hover:-translate-y-0.5 hover:bg-white sm:h-auto sm:px-8 sm:py-4"
              >
                Book Online
              </a>
              <a
                href={`tel:${dispatchPhoneTel}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-base font-black text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-zinc-950 sm:h-auto sm:px-8 sm:py-4"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.24 1.05z" />
                </svg>
                {dispatchPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="px-6 py-20 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-6">
              <p className="text-sm font-black uppercase tracking-[0.35em] text-amber-600">Online booking</p>
              <h2 className="max-w-lg text-4xl font-black tracking-tight sm:text-5xl">Tell us where to pick you up.</h2>
              <p className="max-w-md text-lg leading-8 text-zinc-600">
                Reserve now or schedule ahead. Submit the form and your trip details go straight to dispatch on WhatsApp — they reply to your number with the driver.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[1.75rem] border border-zinc-950/10 bg-white p-4 shadow-2xl shadow-amber-950/10 sm:rounded-[2rem] sm:p-6 lg:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <label className="space-y-1.5 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Full name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">WhatsApp / phone</span>
                <input
                  required
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+1 555 123 4567"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:col-span-2 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Pickup location</span>
                <input
                  required
                  name="pickup"
                  autoComplete="street-address"
                  placeholder="Hotel, airport, address"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:col-span-2 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Destination</span>
                <input
                  required
                  name="destination"
                  placeholder="Where are you going?"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Pickup date</span>
                <input
                  required
                  name="date"
                  min={today}
                  type="date"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Pickup time</span>
                <input
                  required
                  name="time"
                  type="time"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Vehicle</span>
                <select
                  name="vehicle"
                  defaultValue="Standard"
                  className={fieldClass}
                >
                  {Object.keys(vehiclePrices).map((vehicle) => (
                    <option key={vehicle} value={vehicle}>
                      {vehicle}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Passengers</span>
                <input
                  name="passengers"
                  defaultValue="1"
                  min="1"
                  max="8"
                  inputMode="numeric"
                  type="number"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1.5 sm:col-span-2 sm:space-y-2">
                <span className="text-xs font-black uppercase tracking-wide text-zinc-700 sm:text-sm sm:tracking-normal sm:normal-case">Bags</span>
                <input
                  name="bags"
                  defaultValue="0"
                  min="0"
                  max="8"
                  inputMode="numeric"
                  type="number"
                  className={fieldClass}
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-zinc-950 px-6 text-base font-black text-white transition active:translate-y-0 active:bg-amber-400 active:text-zinc-950 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-zinc-950 sm:mt-8 sm:h-auto sm:py-4"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01A9.82 9.82 0 0 0 12.04 2m0 1.67c2.2 0 4.26.86 5.82 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.36c.01-4.54 3.71-8.25 8.25-8.25" />
              </svg>
              <span>Send Booking to WhatsApp</span>
            </button>

            {booking && (
              <div className="taxi-confirm mt-5 space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-zinc-900 sm:mt-6 sm:rounded-3xl sm:p-6">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-700 sm:text-sm sm:tracking-[0.25em]">
                    ✓ Booking sent to dispatch
                  </p>
                  <p className="mt-2 text-base font-black leading-snug sm:mt-3 sm:text-lg">
                    {booking.name}, dispatch will confirm your driver on WhatsApp.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">
                    Pickup from <span className="font-bold">{booking.pickup}</span> to <span className="font-bold">{booking.destination}</span> on {booking.date} at {booking.time}. Estimated fare starts at ₹{booking.estimate}.
                  </p>
                </div>

                <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 ring-1 ring-zinc-950/5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-zinc-500">
                      Waiting for confirmation at
                    </p>
                    <p className="mt-1 text-sm font-black break-words text-zinc-900">{booking.phone}</p>
                  </div>
                  <a
                    href={booking.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-black text-white transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-zinc-950 sm:h-auto sm:py-2.5"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01A9.82 9.82 0 0 0 12.04 2" />
                    </svg>
                    Open WhatsApp Chat
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <section id="service" className="bg-zinc-950 px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-300 sm:text-sm sm:tracking-[0.35em]">Our service</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:mt-5 sm:text-5xl">Reliable rides for the trips that matter.</h2>
          </div>
          <div className="mt-10 divide-y divide-white/15 border-y border-white/15 sm:mt-14">
            {serviceRows.map((service) => (
              <div key={service.title} className="grid gap-3 py-6 sm:py-8 md:grid-cols-[0.4fr_0.6fr] md:items-center md:gap-4">
                <h3 className="text-xl font-black text-amber-200 sm:text-2xl">{service.title}</h3>
                <p className="text-base leading-7 text-white/75 sm:text-lg sm:leading-8">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-600 sm:text-sm sm:tracking-[0.35em]">How it works</p>
            <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight sm:mt-5 sm:text-5xl">A simple flow from request to arrival.</h2>
          </div>
          <ol className="space-y-3 sm:space-y-5">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition active:scale-[0.99] hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md sm:gap-5 sm:rounded-3xl sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-black text-amber-300 sm:h-11 sm:w-11">
                  {index + 1}
                </span>
                <span className="pt-1 text-base font-bold leading-6 text-zinc-800 sm:text-lg sm:leading-7">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="bg-amber-300 px-4 py-14 text-zinc-950 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-700 sm:text-sm sm:tracking-[0.35em]">Need a ride now?</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">Call dispatch or book online anytime.</h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <a
              href={`tel:${dispatchPhoneTel}`}
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-base font-black text-white transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-white hover:text-zinc-950 sm:h-auto sm:px-8 sm:py-4"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.24 1.05z" />
              </svg>
              Call Dispatch
            </a>
            <a
              href="#book"
              className="flex h-14 items-center justify-center rounded-full border-2 border-zinc-950 px-6 text-base font-black text-zinc-950 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-white sm:h-auto sm:px-8 sm:py-4"
            >
              Reserve Online
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-zinc-950 px-6 py-14 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:items-start">
            <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LogoMark size={48} />
              <div className="leading-tight">
                <p className="text-lg font-black text-amber-300">{brandName}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/50">Reliable rides since day one</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/65">
              24/7 taxi and travel booking for local rides, airport transfers and outstation trips. Reliable drivers, clean vehicles, fair fares.
            </p>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-white/50">Contact</p>
              <a href={`tel:${dispatchPhoneTel}`} className="block text-sm font-semibold text-white transition hover:text-amber-300">
                {dispatchPhoneDisplay}
              </a>
              <a
                href={`https://wa.me/${dispatchWhatsAppNumber}`}
                target="_blank"
                rel="noreferrer"
                className="block text-sm font-semibold text-white transition hover:text-amber-300"
              >
                WhatsApp us
              </a>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-white/50">Quick links</p>
              <a href="#book" className="block text-sm font-semibold text-white transition hover:text-amber-300">
                Book a ride
              </a>
              <a href="#service" className="block text-sm font-semibold text-white transition hover:text-amber-300">
                Our services
              </a>
              <a href="#contact" className="block text-sm font-semibold text-white transition hover:text-amber-300">
                Contact dispatch
              </a>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50 md:flex md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Available 24 hours, 7 days a week.</p>
          </div>
        </div>
      </footer>

      {/* Floating mobile action bar — always reachable on phones */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 px-4 py-3 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.15)] backdrop-blur sm:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <a
            href={`tel:${dispatchPhoneTel}`}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-zinc-950 text-sm font-black text-white active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.24 1.05z" />
            </svg>
            Call
          </a>
          <a
            href="#book"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-amber-300 text-sm font-black text-zinc-950 active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01A9.82 9.82 0 0 0 12.04 2" />
            </svg>
            Book
          </a>
        </div>
      </div>
    </main>
  );
}