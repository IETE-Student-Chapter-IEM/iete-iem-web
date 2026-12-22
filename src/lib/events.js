import { activitiesData } from "./activitiesData";
import { galleryData } from "./galleryData";

/**
 * Explicit, verified mapping between gallery collections and the activity
 * events they document. Gallery folders are grouped by calendar year while
 * activities are grouped by academic year, so a few collections belong to an
 * event from a neighbouring academic year.
 *
 * Any gallery collection not listed here is kept as a standalone
 * "photo story" event under its original gallery year — nothing is dropped.
 */
const GALLERY_MATCH = {
  // Gallery year 2026–2027
  "aurora-2026": { year: "2025–2026", title: "AURORA 2K26" },
  "book-fair-2026": { year: "2025–2026", title: "BOOKFAIR 2026" },
  "matlab-workshop-2026": { year: "2025–2026", title: "MATLAB Essentials" },

  // Gallery year 2025–2026
  "aurora-2025": { year: "2024–2025", title: "AURORA 2K25" },
  "book-fair-2025": { year: "2024–2025", title: "BOOKFAIR 2025" },
  "foundation-day-2025": { year: "2025–2026", title: "Foundation Day Celebration" },
  "iem-icdc-2025": { year: "2024–2025", title: "IEM-ICDC 2025" },
  "iete-eastern-zonal-2025": {
    year: "2025–2026",
    title: "IETE Eastern Zonal Congress ISF 2025",
  },
  "matlab-workshop-2025": { year: "2025–2026", title: "AI & ML with MATLAB" },
  "umbrella-distribution-2025": {
    year: "2025–2026",
    title: "Umbrella Distribution Drive",
  },

  // Gallery year 2024–2025
  "best-isf-award-2024": { year: "2024–2025", title: "BEST ISF AWARD" },

  // Gallery year 2023–2024
  "book-fair-2023": { year: "2022–2023", title: "BOOKFAIR 2023" },
  "foundation-day-2023": { year: "2023–2024", title: "Foundation Day Celebration" },
  "iete-students-day-2023": { year: "2022–2023", title: "IETE STUDENT’S DAY" },
  "remastering-python-2023": { year: "2022–2023", title: "REMASTERING PYTHON" },
  "spamrush-2023": { year: "2023–2024", title: "SPAMRUSH" },
  "vasant-mahotsav-2023": { year: "2022–2023", title: "VASANT MAHOTSAV 2023" },

  // Gallery year 2022–2023
  "inaugural-ceremony-2022": { year: "2022–2023", title: "Inaugural Ceremony" },
  "remastering-c-2022": { year: "2022–2023", title: "REMASTERING C LANGUAGE" },
};

const compact = (value = "") =>
  value
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const slugify = (value = "") =>
  compact(value).replace(/\s+/g, "-") || "event";

/* ------------------------------------------------------------------ */
/* Category visual language — restrained, institutional tones          */
/* ------------------------------------------------------------------ */

const TONES = {
  amber: {
    chip: "border-amber-200/80 bg-amber-50 text-amber-800",
    dot: "bg-amber-600",
    text: "text-amber-800",
    soft: "bg-amber-50",
  },
  blue: {
    chip: "border-[#cfdde7] bg-[#eef3f7] text-[#2c5670]",
    dot: "bg-[#3f7696]",
    text: "text-[#2c5670]",
    soft: "bg-[#eef3f7]",
  },
  teal: {
    chip: "border-[#c6e3dc] bg-[#e9f4f1] text-[#14625a]",
    dot: "bg-[#1a8275]",
    text: "text-[#14625a]",
    soft: "bg-[#e9f4f1]",
  },
  emerald: {
    chip: "border-forest-900/10 bg-mint-100 text-forest-800",
    dot: "bg-emerald-brand",
    text: "text-forest-800",
    soft: "bg-mint-100",
  },
  forest: {
    chip: "border-forest-900 bg-forest-900 text-paper",
    dot: "bg-paper",
    text: "text-forest-900",
    soft: "bg-forest-900",
  },
};

const CATEGORY_TONE = {
  Achievement: "amber",
  "Flagship Event": "forest",
  "Talk & Seminar": "blue",
  "Industry Talk": "blue",
  "Alumni Talk": "blue",
  "Lecture & Competition": "blue",
  Conference: "blue",
  Competition: "blue",
  "Coding Competition": "blue",
  Workshop: "teal",
  "Technical Workshop": "teal",
  "Faculty Development": "teal",
  "Community & Outreach": "emerald",
  "Social Initiative": "emerald",
  Foundation: "emerald",
  Celebration: "emerald",
  "Cultural Competition": "emerald",
};

export const toneFor = (category) =>
  TONES[CATEGORY_TONE[category] || "emerald"];

const CATEGORY_ICON = {
  Achievement: "trophy",
  "Flagship Event": "sparkles",
  Workshop: "cpu",
  "Technical Workshop": "cpu",
  "Faculty Development": "cpu",
  "Talk & Seminar": "mic",
  "Industry Talk": "mic",
  "Alumni Talk": "mic",
  "Lecture & Competition": "mic",
  Conference: "mic",
  Competition: "bulb",
  "Coding Competition": "bulb",
  "Cultural Competition": "bulb",
  "Community & Outreach": "heart",
  "Social Initiative": "heart",
  Foundation: "landmark",
  Celebration: "sparkles",
};

export const iconKeyFor = (category) => CATEGORY_ICON[category] || "sparkles";

/* ------------------------------------------------------------------ */
/* Merge activities + gallery into unified events                      */
/* ------------------------------------------------------------------ */

function buildUnifiedEvents() {
  /** @type {Map<string, {year: string, label: string|null, events: any[]}>} */
  const yearMap = new Map();

  const ensureYear = (year, label = null) => {
    if (!yearMap.has(year)) {
      yearMap.set(year, { year, label: null, events: [] });
    }
    const bucket = yearMap.get(year);
    if (label) bucket.label = label;
    return bucket;
  };

  // 1. Register every activity event first (same order as the source data).
  activitiesData.forEach(({ year, label, events }) => {
    const bucket = ensureYear(year, label);

    events.forEach((ev, index) => {
      bucket.events.push({
        id: `activity-${slugify(year)}-${slugify(ev.title)}`,
        year,
        source: "activity",
        order: index,
        title: ev.title,
        subtitle: ev.subtitle ?? null,
        date: ev.date ?? null,
        mode: ev.mode ?? null,
        category: ev.category ?? "Activity",
        description: ev.description ?? null,
        participants: ev.participants ?? null,
        institutes: ev.institutes ?? null,
        highlights: ev.highlights ?? null,
        sessions: ev.sessions ?? null,
        duration: ev.duration ?? null,
        speaker: ev.speaker ?? null,
        speakers: ev.speakers ?? null,
        achievement: ev.achievement ?? null,
        subEvents:
          Array.isArray(ev.events) && ev.events.length > 0 ? ev.events : null,
        photos: [],
        gallery: null,
      });
    });
  });

  // 2. Attach gallery photographs to their matching activity event.
  //    Unmatched gallery collections become standalone photo-story events.
  galleryData.forEach(({ year: galleryYear, events }) => {
    events.forEach((galleryEvent) => {
      const photos = Array.isArray(galleryEvent.photos)
        ? [...galleryEvent.photos]
        : [];
      const match = GALLERY_MATCH[galleryEvent.id];

      if (match) {
        const bucket = yearMap.get(match.year);
        const target = bucket?.events.find(
          (event) =>
            event.source === "activity" &&
            compact(event.title) === compact(match.title),
        );

        if (target) {
          target.photos = photos;
          target.gallery = {
            id: galleryEvent.id,
            title: galleryEvent.title,
            category: galleryEvent.category,
            year: galleryYear,
          };
          return;
        }
      }

      const bucket = ensureYear(galleryYear);
      bucket.events.push({
        id: `gallery-${galleryEvent.id}`,
        year: galleryYear,
        source: "gallery",
        order: bucket.events.length,
        title: galleryEvent.title,
        subtitle: null,
        date: null,
        mode: null,
        category: galleryEvent.category,
        description: null,
        participants: null,
        institutes: null,
        highlights: null,
        sessions: null,
        duration: null,
        speaker: null,
        speakers: null,
        achievement: null,
        subEvents: null,
        photos,
        gallery: {
          id: galleryEvent.id,
          title: galleryEvent.title,
          category: galleryEvent.category,
          year: galleryYear,
        },
      });
    });
  });

  // 3. Academic years, newest first.
  return [...yearMap.values()].sort((a, b) => b.year.localeCompare(a.year));
}

export const eventYears = buildUnifiedEvents();

export const allEvents = eventYears.flatMap((year) => year.events);

export const DEFAULT_EVENT_YEAR =
  eventYears.find((year) => year.label)?.year || eventYears[0]?.year || "all";

export const eventStats = {
  events: allEvents.length,
  photos: allEvents.reduce((sum, event) => sum + event.photos.length, 0),
  photoEvents: allEvents.filter((event) => event.photos.length > 0).length,
  textEvents: allEvents.filter((event) => event.photos.length === 0).length,
  years: eventYears.length,
  activityEvents: allEvents.filter((event) => event.source === "activity").length,
  galleryCollections: allEvents.filter((event) => Boolean(event.gallery)).length,
};

export const getEventById = (id) => allEvents.find((event) => event.id === id);
