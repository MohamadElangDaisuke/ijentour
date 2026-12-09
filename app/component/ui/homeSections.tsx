import { TravelResourcesInteractive } from "./TravelResourcesInteractive";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  UserRound,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { serializeTravelResource } from "@/lib/travel-resources-validation";
import type { TravelResourceDTO } from "@/lib/travel-resources-defaults";

const interests = [
  {
    label: "Adventure",
    category: "Ijen Insights",
    image: "https://images.pexels.com/photos/672358/pexels-photo-672358.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Nature",
    category: "Destinations",
    image: "https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Birding",
    category: "Destinations",
    image: "https://images.pexels.com/photos/97533/pexels-photo-97533.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    label: "Culture",
    category: "Local Culture",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Culinary",
    category: "Culinary",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Travel Tips",
    category: "Tips & Tricks",
    image: "https://images.pexels.com/photos/1051075/pexels-photo-1051075.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const localGuides = [
  {
    name: "Guide Name 01",
    specialty: "Local Birding Guide",
    description: "Add the guide's birdwatching experience and knowledge of local habitats.",
  },
  {
    name: "Guide Name 02",
    specialty: "Field Guide",
    description: "Add how this guide helps visitors explore birding locations around Ijen.",
  },
  {
    name: "Guide Name 03",
    specialty: "Birding Guide",
    description: "Add this guide's experience supporting birdwatching trips and habitat discovery.",
  },
  {
    name: "Guide Name 04",
    specialty: "Birding Guide",
    description: "Add how this guide helps guests spot forest birds around Mount Ijen.",
  },
  {
    name: "Guide Name 05",
    specialty: "Field Assistant",
    description: "Add this team member's role in trip logistics and practical support.",
  },
];

export function ExploreByInterestSection() {
  return (
    <section
      id="explore-by-interest"
      aria-labelledby="explore-by-interest-heading"
      className="bg-secondary-50 px-4 py-10 sm:px-8 sm:py-12 lg:py-16 dark:bg-secondary-950"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
        <header className="max-w-md text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">Explore by interest</p>
          <h2 id="explore-by-interest-heading" className="mt-3 text-3xl font-black tracking-tight text-secondary-950 sm:text-4xl dark:text-white">
            Travel Your Way
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-secondary-600 dark:text-secondary-300">
            Find inspiration for the kind of journey you want to take.
          </p>
        </header>
        <div className="grid grid-cols-2 sm:grid-cols-3">
          {interests.map(({ label, category, image }) => (
            <Link
              key={label}
              href={`/blog?category=${encodeURIComponent(category)}`}
              className="group relative isolate flex min-h-40 sm:min-h-56 transform-gpu flex-col justify-end overflow-hidden border border-white/20 p-3.5 sm:p-6 transition duration-500 ease-out hover:z-20 hover:scale-[1.03] focus-visible:z-20 focus-visible:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary-400 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover opacity-70 transition duration-700 ease-out group-hover:scale-110 group-hover:opacity-100 group-focus-visible:scale-110 group-focus-visible:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-colors duration-500 group-hover:from-black/70 group-focus-visible:from-black/70"
              />
              <span className="relative z-10">
                <span className="block text-base font-bold text-white sm:text-xl">{label}</span>
                <span className="mt-1 sm:mt-2 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-primary-300 transition-colors group-hover:text-primary-200 group-focus-visible:text-primary-200">
                  Explore articles <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function LocalGuidesSection() {
  let guides: any[] = [];
  try {
    guides = await prisma.staff.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error: any) {
    console.warn("Could not load staff from database, using fallback:", error?.message || "Database connection error");
  }

  const displayGuides = guides && guides.length > 0 ? guides : localGuides;

  return (
    <section
      id="local-guides"
      aria-labelledby="local-guides-heading"
      className="bg-secondary-50 px-4 py-10 sm:px-8 sm:py-12 lg:py-16 dark:bg-secondary-900/40"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-8 max-w-4xl text-center sm:mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400 sm:text-xs">Local knowledge, shared</p>
          <h2 id="local-guides-heading" className="mt-3 text-2xl font-black tracking-tight text-secondary-950 sm:text-3xl lg:text-4xl dark:text-white">
            Meet Our Tour Guides & Field Team
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary-600 sm:text-base dark:text-secondary-300">
            Meet our certified local guides and former sulfur miners supporting your adventures around Mount Ijen and East Java.
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {displayGuides.map((guide: any) => (
            <article
              key={guide.id || guide.name}
              className="group flex min-h-full flex-col items-center rounded-2xl border border-secondary-200 bg-white p-5 text-center shadow-xs transition hover:border-primary-400 hover:shadow-md dark:border-secondary-800 dark:bg-secondary-900"
            >
              <div className="relative flex h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-primary-500/30 p-1">
                {guide.avatarUrl ? (
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    <Image
                      src={guide.avatarUrl}
                      alt={guide.name}
                      fill
                      sizes="96px"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary-100 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400">
                    <UserRound className="h-8 w-8" aria-hidden="true" />
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-base font-bold text-secondary-950 dark:text-white">{guide.name}</h3>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
                {guide.specialty || guide.role || "Tour Guide"}
              </p>
              {guide.experience && (
                <span className="mt-1 inline-block rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] font-medium text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400">
                  {guide.experience}
                </span>
              )}
              <p className="mt-3 text-xs leading-relaxed text-secondary-600 dark:text-secondary-300">
                {guide.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}



export async function TravelResourcesSection() {
  let resources: TravelResourceDTO[] = [];
  try {
    const rows = await prisma.travelResource.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    resources = rows.map(serializeTravelResource);
  } catch (error) {
    console.error("[TravelResourcesSection] Failed to load from database, using defaults:", error);
  }

  return (
    <section
      id="travel-resources"
      aria-labelledby="travel-resources-heading"
      className="bg-white dark:bg-secondary-950 px-3.5 py-14 sm:px-8 sm:py-20 lg:py-24 w-full min-w-0 max-w-full overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full min-w-0 max-w-full">
        <div className="mb-8 sm:mb-10 max-w-3xl w-full min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">Travel planning resources</p>
          <h2 id="travel-resources-heading" className="mt-3 text-xl font-black tracking-tight text-secondary-950 dark:text-white sm:text-4xl break-words">
            Mount Ijen Trekking Guide &amp; Preparation Checklist
          </h2>
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-secondary-700 dark:text-secondary-300 sm:text-base break-words">
            Select a guide category to explore mandatory documents, cold-weather clothing (&lt;10°C), sulfur respirator gear, and vital tips before your trek.
          </p>
        </div>

        <TravelResourcesInteractive resources={resources} />
      </div>
    </section>
  );
}

export function CustomTourCtaSection() {
  const destinationImages = [
    { src: "/images/the-best-view-of-kawah.webp", alt: "Mount Ijen crater" },
    { src: "/images/djawatan.png", alt: "De Djawatan forest" },
    { src: "/images/pkg-waterfall.png", alt: "Banyuwangi waterfall" },
    { src: "/images/pkg-crater.png", alt: "Volcanic crater landscape" },
    { src: "/images/pkg-bali.png", alt: "Banyuwangi coastal scenery" },
    { src: "/images/ijen-expedition-tour.webp", alt: "Ijen trekking experience" },
    { src: "/images/HeroSection.webp", alt: "Mount Ijen landscape" },
    { src: "/images/the-best-view-of-kawah.webp", alt: "Ijen crater lake" },
    { src: "/images/djawatan.png", alt: "Banyuwangi forest" },
  ];

  return (
    <section
      id="custom-tour"
      aria-labelledby="custom-tour-heading"
      className="bg-white dark:bg-[#152B31] px-4 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-secondary-200 dark:border-secondary-800 bg-secondary-50 dark:bg-secondary-950 lg:grid-cols-2">
        <div className="relative isolate flex min-h-[380px] items-end overflow-hidden bg-secondary-950 px-6 py-8 sm:min-h-[440px] sm:px-10 sm:py-12 lg:min-h-[500px] lg:px-12">
          <div
            className="pointer-events-none absolute inset-0 z-0 grid grid-cols-3 grid-rows-3 opacity-55"
            aria-hidden="true"
          >
            {destinationImages.map((image, index) => (
              <div key={`${image.src}-${index}`} className="relative min-h-0 min-w-0 overflow-hidden">
                <Image src={image.src} alt="" fill sizes="(max-width: 1024px) 40vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-secondary-950/90 via-secondary-950/55 to-secondary-950/35" aria-hidden="true" />
          <div className="relative z-20 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-400">Mount Ijen Tour · Banyuwangi</p>
            <h2 id="custom-tour-heading" className="mt-3 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your next journey starts here.
            </h2>
          </div>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-400">Custom tour</p>
          <h3 className="mt-3 text-2xl font-black tracking-tight text-secondary-950 dark:text-white sm:text-3xl">
            Custom Your Destination
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-secondary-700 dark:text-secondary-300 sm:text-base">
            Choose the places you want to visit, then tell us your dates and group size. Our travel team will help plan an itinerary around your trip.
          </p>
          <Link
            href="/custom-package"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-500 px-6 py-3.5 text-sm font-bold text-secondary-950 dark:text-secondary-950 transition hover:bg-primary-400 sm:w-fit"
          >
            Custom your destination <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
