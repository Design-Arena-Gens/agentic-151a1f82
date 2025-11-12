"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import clsx from "clsx";

type Platform =
  | "Instagram Reels"
  | "Instagram Carousel"
  | "TikTok"
  | "YouTube Shorts"
  | "Pinterest"
  | "LinkedIn"
  | "Threads";

const PLATFORM_OPTIONS: Platform[] = [
  "Instagram Reels",
  "Instagram Carousel",
  "TikTok",
  "YouTube Shorts",
  "Pinterest",
  "LinkedIn",
  "Threads"
];

const TONES = [
  "Opulent & Sensory",
  "Minimalist Chic",
  "Adventurous Sophistication",
  "Warm & Inviting",
  "Editorial Luxury"
];

const PERSONAS = [
  "Ultra-high-net-worth couple",
  "Design-forward digital nomad",
  "Multi-generational family",
  "C-suite retreat planner",
  "Wellness-focused traveler"
];

const LAUNCH_WINDOWS = [
  "48-hour teaser sprint",
  "1-week storytelling arc",
  "2-week experiential build-up",
  "30-day brand experience"
];

type CampaignInput = {
  destination: string;
  persona: string;
  tone: string;
  launchWindow: string;
  highlights: string;
  platforms: Platform[];
};

type CampaignOutput = {
  posts: Array<{
    id: string;
    title: string;
    caption: string;
    platforms: Platform[];
    tone: string;
    hashtags: string[];
    hook: string;
  }>;
  calendar: Array<{
    day: string;
    focus: string;
    format: string;
    sensoryCue: string;
  }>;
  strategyNotes: string[];
};

const DEFAULT_INPUT: CampaignInput = {
  destination: "Amalfi Coast, Italy",
  persona: PERSONAS[0],
  tone: TONES[0],
  launchWindow: LAUNCH_WINDOWS[1],
  highlights:
    "Sunset yacht charter | Private lemon grove dinner with Michelin chef | Cliffside infinity suite with Loro Piana linens",
  platforms: ["Instagram Reels", "TikTok", "Pinterest"]
};

const createRng = (seed: string) => {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += h << 13;
    h ^= h >>> 7;
    h += h << 3;
    h ^= h >>> 17;
    h += h << 5;
    return (h >>> 0) / 4294967296;
  };
};

const pick = <T,>(rng: () => number, pool: readonly T[]) =>
  pool[Math.floor(rng() * pool.length)];

const headlineFragments = [
  "A Symphony of",
  "Curated Moments in",
  "Sculpting Time Among",
  "The Art of Arrival:",
  "Where Horizon Meets",
  "Sunset Rituals Along",
  "Decode the Quiet Allure of",
  "Bespoke Reveries Across"
];

const hookFragments = [
  "The itinerary whispers in vintage champagne hues.",
  "Every frame is bathed in golden-hour serenity.",
  "A cinematic glide through spaces designed for reverie.",
  "Where every detail is tailored to your signature.",
  "For those who collect memories—not souvenirs.",
  "When the journey is as polished as the destination.",
  "Because legacy deserves a stage this luminous.",
  "Experience the silence that luxury buys you."
];

const sensoryDetails = [
  "salt-kissed breezes perfumed with Amalfi lemons",
  "velvet twilight cascading over terraced vineyards",
  "hand-blown Murano glass catching candlelit reflections",
  "the hush of private cabanas carved into limestone cliffs",
  "warmth of travertine underfoot at sunrise yoga",
  "artisan ceramics resting on Carrara marble",
  "floating breakfasts framed by sapphire horizons",
  "silk-textured sky as drones trace the coastline"
];

const hashtagSets = [
  [
    "#LuxeVoyage",
    "#UltraLuxuryTravel",
    "#AmalfiIcon",
    "#PrivateParadise",
    "#CuratedJourneys"
  ],
  [
    "#SartorialStay",
    "#DesignDestinations",
    "#SignatureEscapes",
    "#VelvetHorizons",
    "#JetsetJournal"
  ],
  [
    "#SlowLuxury",
    "#CoastalGrandur",
    "#GoldenHourClub",
    "#YachtLifeCurated",
    "#TailoredRetreat"
  ],
  [
    "#RareAirRetreat",
    "#BeyondFiveStars",
    "#DestinationBespoke",
    "#LegacyTravel",
    "#CollectorOfMoments"
  ]
];

const formatIdeas = [
  "5-second cinematic cold open, then voiceover over smooth drone sweep",
  "Typography-led carousel pairing quote overlays with detail shots",
  "POV walkthrough with tactile close-ups + subtle ASMR soundscape",
  "Split screen comparing day vs. twilight ambience",
  "Narrated luxury unboxing of welcome ritual",
  "Story beat sequencing from aerial to intimate perspectives"
];

const platformAngles: Record<Platform, string[]> = {
  "Instagram Reels": [
    "30-second teaser blending superyacht glide with lemon grove dinner reveal",
    "Storytelling reel anchored by ASMR soundscape of waves + champagne"
  ],
  "Instagram Carousel": [
    "Frame-by-frame narrative with editorial typography and negative space",
    "Texture study featuring linens, artisanal ceramics, and signature cocktails"
  ],
  TikTok: [
    "Unscripted reaction to cinematic arrival moment + itinerary overlay",
    "POV montage with trending luxe audio and quick transformations"
  ],
  "YouTube Shorts": [
    "Vertical micro-documentary with whispered narrative and subtitles",
    "Behind-the-scenes of concierge team orchestrating bespoke touches"
  ],
  Pinterest: [
    "Moodboard of chromatic palettes, tablescapes, and architectural lines",
    "Mini itinerary pin pairing locations with seasonal styling tips"
  ],
  LinkedIn: [
    "Thought leadership post on destination ROI for executive retreats",
    "Highlight on sustainability credentials and local artisan partnerships"
  ],
  Threads: [
    "Micro-storytelling thread spotlighting the sensory arc of the stay",
    "Luxury travel hot take inviting high-engagement conversations"
  ]
};

const sensoryCues = [
  "Candlelit reflections flicker across the teak deck",
  "Champagne effervescence syncs with the tide",
  "Aromas of charred Amalfi citrus drift through the grove",
  "Velveteen sea breeze cools the infinity edge fog",
  "Piano notes spill from the suite as dusk settles"
];

const calendarFocus = [
  "Reveal the horizon-defining signature moment",
  "Showcase sensory-laden dining rituals",
  "Spotlight concierge-level personalization",
  "Highlight behind-the-scenes craftsmanship",
  "Elevate wellness and restoration touchpoints",
  "Tap into aspirational storytelling for legacy building"
];

const calendarFormats = [
  "Ultra-short cinematic reel",
  "High-polish carousel narrative",
  "Editorial-inspired still with caption story",
  "Immersive POV walkthrough",
  "Founder voiceover vignette",
  "Live Q&A with on-site creator"
];

const strategyHighlights = [
  "Lead with scarcity — limited suites and concierge moments build urgency.",
  "Anchor each story with a tactile detail to ground the luxury promise.",
  "Rotate platform pacing to maintain omnichannel anticipation.",
  "Pair editorial captions with sensory verbs to heighten immersion.",
  "Design each CTA around the next micro-conversion: inquire, reserve, explore."
];

const generateCampaign = (input: CampaignInput): CampaignOutput => {
  const seed = `${input.destination}-${input.persona}-${input.tone}-${input.launchWindow}-${input.highlights}-${input.platforms.join(
    "-"
  )}-${Date.now()}`;
  const rng = createRng(seed);
  const posts = Array.from({ length: 3 }).map((_, idx) => {
    const title = `${pick(rng, headlineFragments)} ${input.destination}`;
    const hook = pick(rng, hookFragments);
    const bodyHighlights = input.highlights
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    const highlight = bodyHighlights.length
      ? pick(rng, bodyHighlights)
      : "Private sunset terrace with bespoke tasting menu";
    const sensory = pick(rng, sensoryDetails);
    const format = pick(rng, formatIdeas);
    const toneChip = input.tone.split(" ")[0] ?? input.tone;
    const caption = [
      hook,
      ``,
      `◦ Signature Moment: ${highlight}`,
      `◦ Sensory Detail: ${sensory}`,
      `◦ Format: ${format}`,
      ``,
      `CTA → Reserve the ${input.destination} experience curated for ${input.persona.toLowerCase()}.`
    ].join("\n");
    const hashtags = pick(rng, hashtagSets);
    const platformChoices = input.platforms.length
      ? input.platforms
      : [pick(rng, PLATFORM_OPTIONS)];
    const uniquePlatforms = Array.from(new Set([pick(rng, platformChoices), pick(rng, platformChoices), pick(rng, platformChoices)]));
    return {
      id: `${idx}-${seed}`,
      title,
      hook,
      caption,
      tone: toneChip,
      platforms: uniquePlatforms,
      hashtags
    };
  });

  const calendar = Array.from({ length: 4 }).map((_, index) => ({
    day: `Day ${index + 1}`,
    focus: pick(rng, calendarFocus),
    format: pick(rng, calendarFormats),
    sensoryCue: pick(rng, sensoryCues)
  }));

  const notes = Array.from({ length: 3 }).map(() => pick(rng, strategyHighlights));

  return { posts, calendar, strategyNotes: Array.from(new Set(notes)) };
};

export default function Page() {
  const [form, setForm] = useState<CampaignInput>(DEFAULT_INPUT);
  const [campaign, setCampaign] = useState<CampaignOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const luxuryHashtags = useMemo(
    () => hashtagSets.flat().slice(0, 8),
    []
  );

  const handlePlatformToggle = (platform: Platform) => {
    setForm((prev) => {
      const next = prev.platforms.includes(platform)
        ? prev.platforms.filter((item) => item !== platform)
        : [...prev.platforms, platform];
      return { ...prev, platforms: next };
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    const output = generateCampaign(form);
    setCampaign(output);
    setLoading(false);
  };

  const handleReset = () => {
    setForm(DEFAULT_INPUT);
    setCampaign(null);
  };

  return (
    <motion.main
      className="page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section className="page-header">
        <div>
          <h1>LuxeVoyage Social Studio</h1>
          <p className="tagline">
            Craft cinematic, high-converting luxury travel narratives in seconds.
            Curate your destination, infuse bespoke highlights, and unlock a
            platform-ready content suite engineered for affluent audiences.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="pill-bar"
        >
          {luxuryHashtags.map((hashtag) => (
            <span key={hashtag} className="pill">
              {hashtag}
            </span>
          ))}
        </motion.div>
      </section>

      <div className="grid">
        <motion.section
          className="panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h2 className="panel-title">Campaign Blueprint</h2>
          <div className="divider" />
          <div className="form-grid">
            <div className="field">
              <label>Destination Spotlight</label>
              <input
                value={form.destination}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, destination: event.target.value }))
                }
                placeholder="e.g. Aman Kyoto, Japan"
              />
            </div>
            <div className="field">
              <label>Traveler Persona</label>
              <select
                value={form.persona}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, persona: event.target.value }))
                }
              >
                {PERSONAS.map((persona) => (
                  <option key={persona} value={persona}>
                    {persona}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Signature Tone</label>
              <select
                value={form.tone}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, tone: event.target.value }))
                }
              >
                {TONES.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Launch Window</label>
              <select
                value={form.launchWindow}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, launchWindow: event.target.value }))
                }
              >
                {LAUNCH_WINDOWS.map((window) => (
                  <option key={window} value={window}>
                    {window}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Luxury Highlights</label>
              <textarea
                value={form.highlights}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, highlights: event.target.value }))
                }
                placeholder="List signature experiences separated by |"
              />
            </div>
            <div className="field">
              <label>Platform Focus</label>
              <div className="pill-bar">
                {PLATFORM_OPTIONS.map((platform) => {
                  const active = form.platforms.includes(platform);
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => handlePlatformToggle(platform)}
                      className={clsx("secondary", "platform-chip", {
                        active
                      })}
                      style={{
                        opacity: active ? 1 : 0.55,
                        borderColor: active
                          ? "rgba(56,189,248,0.8)"
                          : "rgba(148,163,184,0.3)",
                        background: active
                          ? "rgba(56,189,248,0.18)"
                          : "rgba(15,23,42,0.6)",
                        color: active ? "var(--accent)" : "var(--muted)"
                      }}
                    >
                      {platform}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="actions">
            <button
              className="primary"
              type="button"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Curating..." : "Craft Campaign"}
            </button>
            <button className="secondary" type="button" onClick={handleReset}>
              Reset
            </button>
          </div>
        </motion.section>

        <motion.section
          className="panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2 className="panel-title">Luxury Content Suite</h2>
          <div className="divider" />
          {campaign ? (
            <div className="output-list">
              {campaign.posts.map((post) => (
                <motion.article
                  key={post.id}
                  className="output-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="output-header">
                    <span className="badge">{post.tone}</span>
                    <div className="platform-icons">
                      {post.platforms.map((platform) => (
                        <span key={platform} className="platform-chip">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                  <strong>{post.title}</strong>
                  <p className="tone-chip">{post.hook}</p>
                  <pre
                    style={{
                      whiteSpace: "pre-wrap",
                      margin: "0",
                      fontFamily: "inherit",
                      color: "rgba(248,250,252,0.85)"
                    }}
                  >
                    {post.caption}
                  </pre>
                  <div className="pill-bar">
                    {post.hashtags.map((hashtag) => (
                      <span key={hashtag} className="pill">
                        {hashtag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              Configure your campaign to unlock cinematic story starters ready for
              Instagram, TikTok, LinkedIn, and more.
            </div>
          )}
        </motion.section>

        <motion.section
          className="panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="panel-title">Rollout Intelligence</h2>
          <div className="divider" />
          {campaign ? (
            <>
              <div className="calendar-grid">
                {campaign.calendar.map((item) => (
                  <div key={item.day} className="calendar-item">
                    <strong>{item.day}</strong>
                    <span>{item.focus}</span>
                    <span style={{ color: "var(--accent)" }}>{item.format}</span>
                    <span style={{ fontStyle: "italic", opacity: 0.78 }}>
                      {item.sensoryCue}
                    </span>
                  </div>
                ))}
              </div>
              <div className="meta">
                <strong>Strategist Notes</strong>
                <ul style={{ margin: "0.75rem 0 0", paddingLeft: "1.2rem" }}>
                  {campaign.strategyNotes.map((note) => (
                    <li key={note} style={{ marginBottom: "0.5rem" }}>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="empty-state">
              Generate a campaign to reveal the channel pacing, sensory cues, and
              high-level strategy guidance for your rollout.
            </div>
          )}
        </motion.section>
      </div>
    </motion.main>
  );
}
