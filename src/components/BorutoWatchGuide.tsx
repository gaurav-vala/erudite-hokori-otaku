import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  RotateLeft01Icon,
  Search01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'

type ArcCategory =
  | 'Manga Canon'
  | 'Anime Canon'
  | 'Novel Adaptation'
  | 'Filler'

interface ArcItem {
  id: string
  title: string
  start: number
  end: number
  category: ArcCategory
  recommendedOrder?: number
  recommendedRange?: string
  recommendedCount?: number
}

const ARCS: ArcItem[] = [
  {
    id: 'academy-entrance',
    title: 'Academy Entrance',
    start: 1,
    end: 15,
    category: 'Anime Canon',
    recommendedOrder: 1,
    recommendedRange: '1–15',
    recommendedCount: 15,
  },
  {
    id: 'sarada-uchiha',
    title: 'Sarada Uchiha',
    start: 16,
    end: 24,
    category: 'Manga Canon',
    recommendedOrder: 2,
    recommendedRange: '17–24',
    recommendedCount: 8,
  },
  {
    id: 'school-trip',
    title: 'School Trip',
    start: 25,
    end: 32,
    category: 'Anime Canon',
  },
  {
    id: 'graduation-genin',
    title: 'Graduation / Genin',
    start: 33,
    end: 41,
    category: 'Anime Canon',
    recommendedOrder: 3,
    recommendedRange: '33–41',
    recommendedCount: 9,
  },
  {
    id: 'byakuya-gang',
    title: 'Byakuya Gang',
    start: 42,
    end: 47,
    category: 'Anime Canon',
    recommendedOrder: 4,
    recommendedRange: '42–47',
    recommendedCount: 6,
  },
  {
    id: 'genin-shorts',
    title: 'Genin Shorts',
    start: 48,
    end: 50,
    category: 'Filler',
  },
  {
    id: 'versus-momoshiki',
    title: 'Versus Momoshiki',
    start: 51,
    end: 66,
    category: 'Manga Canon',
    recommendedOrder: 5,
    recommendedRange: '51–66',
    recommendedCount: 16,
  },
  {
    id: 'cho-chos-love',
    title: "Cho-Cho's Love",
    start: 67,
    end: 69,
    category: 'Filler',
  },
  {
    id: 'mitsukis-will',
    title: "Mitsuki's Will",
    start: 70,
    end: 92,
    category: 'Anime Canon',
  },
  {
    id: 'parent-and-child',
    title: 'Parent and Child',
    start: 93,
    end: 95,
    category: 'Novel Adaptation',
    recommendedOrder: 6,
    recommendedRange: '93–95',
    recommendedCount: 3,
  },
  {
    id: 'jugo-cursed-mark',
    title: 'Jugo / Cursed Mark',
    start: 98,
    end: 103,
    category: 'Anime Canon',
  },
  {
    id: 'steam-ninja-scrolls',
    title: 'Steam Ninja Scrolls',
    start: 106,
    end: 111,
    category: 'Novel Adaptation',
    recommendedOrder: 7,
    recommendedRange: '106–111',
    recommendedCount: 6,
  },
  {
    id: 'konohamarus-love',
    title: "Konohamaru's Love",
    start: 116,
    end: 119,
    category: 'Filler',
  },
  {
    id: 'one-tail-escort',
    title: 'One-Tail Escort',
    start: 120,
    end: 127,
    category: 'Anime Canon',
  },
  {
    id: 'time-slip',
    title: 'Time Slip',
    start: 128,
    end: 140,
    category: 'Anime Canon',
    recommendedOrder: 8,
    recommendedRange: '128–140',
    recommendedCount: 13,
  },
  {
    id: 'mujina-bandits',
    title: 'Mujina Bandits',
    start: 141,
    end: 156,
    category: 'Manga Canon',
    recommendedOrder: 9,
    recommendedRange: '141–151',
    recommendedCount: 11,
  },
  {
    id: 'kara-actuation',
    title: 'Kara Actuation',
    start: 157,
    end: 177,
    category: 'Anime Canon',
    recommendedOrder: 10,
    recommendedRange: '157–175',
    recommendedCount: 19,
  },
  {
    id: 'vessel-kawaki',
    title: 'Vessel / Kawaki',
    start: 178,
    end: 205,
    category: 'Manga Canon',
    recommendedOrder: 11,
    recommendedRange: '178–205',
    recommendedCount: 28,
  },
  {
    id: 'otsutsuki-awakening',
    title: 'Otsutsuki Awakening',
    start: 206,
    end: 220,
    category: 'Manga Canon',
    recommendedOrder: 12,
    recommendedRange: '206–220',
    recommendedCount: 15,
  },
  {
    id: 'chunin-re-exams',
    title: 'Chunin Re-Exams',
    start: 221,
    end: 230,
    category: 'Anime Canon',
  },
  {
    id: 'funato-war',
    title: 'Funato War',
    start: 231,
    end: 260,
    category: 'Anime Canon',
  },
  {
    id: 'kawaki-academy',
    title: 'Kawaki Academy',
    start: 261,
    end: 273,
    category: 'Anime Canon',
  },
  {
    id: 'labyrinth-game',
    title: 'Labyrinth Game',
    start: 274,
    end: 281,
    category: 'Anime Canon',
    recommendedOrder: 13,
    recommendedRange: '274–281',
    recommendedCount: 8,
  },
  {
    id: 'sasuke-retsuden',
    title: 'Sasuke Retsuden',
    start: 282,
    end: 286,
    category: 'Novel Adaptation',
  },
  {
    id: 'code-invasion',
    title: 'Code Invasion',
    start: 287,
    end: 293,
    category: 'Manga Canon',
    recommendedOrder: 14,
    recommendedRange: '287–293',
    recommendedCount: 7,
  },
]

const SLIDES = Array.from({ length: 11 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0')
  return `/images/boruto-guide/slide-${num}.png`
})

const STORAGE_KEY = 'hokori-boruto-watch-progress-v1'

type FilterTab = 'Recommended' | 'All' | ArcCategory

const CATEGORY_STYLES: Record<ArcCategory, string> = {
  'Manga Canon':
    'text-red-600 dark:text-red-400 bg-red-600/10 dark:bg-red-400/10',
  'Anime Canon':
    'text-amber-700 dark:text-amber-300 bg-amber-500/10 dark:bg-amber-400/10',
  'Novel Adaptation':
    'text-sky-700 dark:text-sky-300 bg-sky-500/10 dark:bg-sky-400/10',
  Filler: 'text-muted-foreground bg-secondary',
}

export function BorutoWatchGuide() {
  const [filter, setFilter] = React.useState<FilterTab>('Recommended')
  const [episodeInput, setEpisodeInput] = React.useState('')
  const [watchedIds, setWatchedIds] = React.useState<string[]>([])
  const [slideIndex, setSlideIndex] = React.useState(0)

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setWatchedIds(parsed)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const toggleWatched = (id: string) => {
    setWatchedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  const resetProgress = () => {
    setWatchedIds([])
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore storage errors
    }
  }

  const parsedEpisode = Number(episodeInput.trim())
  const matchedArc =
    episodeInput.trim() !== '' &&
    Number.isInteger(parsedEpisode) &&
    parsedEpisode >= 1 &&
    parsedEpisode <= 293
      ? ARCS.find(
          (arc) => parsedEpisode >= arc.start && parsedEpisode <= arc.end,
        )
      : undefined

  const recommendedArcs = ARCS.filter((arc) => arc.recommendedOrder !== undefined)
  const totalRecommendedEpisodes = recommendedArcs.reduce(
    (sum, arc) => sum + (arc.recommendedCount ?? 0),
    0,
  )
  const watchedRecommendedEpisodes = recommendedArcs.reduce(
    (sum, arc) =>
      watchedIds.includes(arc.id) ? sum + (arc.recommendedCount ?? 0) : sum,
    0,
  )
  const progressPercent = Math.round(
    (watchedRecommendedEpisodes / totalRecommendedEpisodes) * 100,
  )

  const filteredArcs = ARCS.filter((arc) => {
    if (filter === 'Recommended') return arc.recommendedOrder !== undefined
    if (filter === 'All') return true
    return arc.category === filter
  })

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'Recommended', label: 'Recommended (14)' },
    { key: 'All', label: 'All Arcs (25)' },
    { key: 'Manga Canon', label: 'Manga Canon' },
    { key: 'Anime Canon', label: 'Anime Canon' },
    { key: 'Novel Adaptation', label: 'Novels' },
    { key: 'Filler', label: 'Filler' },
  ]

  return (
    <div className="not-prose my-6 flex flex-col gap-5 [&_img]:!my-0">
      {/* Progress & Episode Finder Panel */}
      <div className="bg-secondary/30 flex flex-col gap-3 rounded-xl border p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold">
              Recommended Watch-Path Progress
            </span>
            <span className="text-muted-foreground text-xs">
              {watchedRecommendedEpisodes} of {totalRecommendedEpisodes}{' '}
              essential episodes watched ({progressPercent}%)
            </span>
          </div>
          {watchedIds.length > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors"
            >
              <HugeiconsIcon icon={RotateLeft01Icon} className="size-3.5" />
              Reset
            </button>
          )}
        </div>

        <div
          className="bg-secondary h-1.5 w-full overflow-hidden rounded-full"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-red-600 transition-all duration-300 dark:bg-red-400"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Episode Lookup */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <label
            htmlFor="boruto-episode-lookup"
            className="text-muted-foreground flex items-center gap-2 text-xs font-medium"
          >
            <HugeiconsIcon icon={Search01Icon} className="size-4" />
            <span>Check an episode (1–293):</span>
          </label>
          <input
            id="boruto-episode-lookup"
            type="number"
            min={1}
            max={293}
            value={episodeInput}
            onChange={(e) => setEpisodeInput(e.target.value)}
            placeholder="e.g. 157"
            className="bg-background focus-visible:ring-ring w-28 rounded-md border px-2.5 py-1 text-sm focus-visible:ring-2 focus-visible:outline-none"
          />
        </div>

        {episodeInput.trim() !== '' && (
          <div className="bg-background rounded-lg border p-3 text-xs">
            {matchedArc ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-semibold">
                    Episode {parsedEpisode}: {matchedArc.title}
                  </span>{' '}
                  <span className="text-muted-foreground">
                    (Ep. {matchedArc.start}–{matchedArc.end})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 font-medium',
                      CATEGORY_STYLES[matchedArc.category],
                    )}
                  >
                    {matchedArc.category}
                  </span>
                  <span className="font-medium">
                    {matchedArc.recommendedOrder
                      ? `Watch-Path #${String(matchedArc.recommendedOrder).padStart(2, '0')}`
                      : 'Optional / Skippable'}
                  </span>
                </div>
              </div>
            ) : (
              <span className="text-muted-foreground">
                {parsedEpisode >= 1 && parsedEpisode <= 293
                  ? `Episode ${parsedEpisode} is a standalone transition episode between arcs.`
                  : 'Enter a valid episode number between 1 and 293.'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter Boruto arcs"
        className="flex flex-wrap gap-1.5"
      >
        {tabs.map((tab) => {
          const active = filter === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.key)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                active
                  ? 'border-foreground bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50',
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Compact Arc Cards (using div grid so prose ul/li/p rules cannot leak) */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {filteredArcs.map((arc) => {
          const isWatched = watchedIds.includes(arc.id)
          const episodeDisplay =
            filter === 'Recommended' && arc.recommendedRange
              ? arc.recommendedRange
              : `${arc.start}–${arc.end}`
          const epCount =
            filter === 'Recommended' && arc.recommendedCount
              ? arc.recommendedCount
              : arc.end - arc.start + 1

          return (
            <button
              key={arc.id}
              type="button"
              onClick={() => toggleWatched(arc.id)}
              className={cn(
                'focus-visible:ring-ring flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none',
                isWatched
                  ? 'bg-secondary/50 border-red-600/30 dark:border-red-400/30'
                  : 'hover:bg-secondary/30',
              )}
            >
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {arc.recommendedOrder && (
                    <span className="text-muted-foreground font-mono font-semibold">
                      #{String(arc.recommendedOrder).padStart(2, '0')}
                    </span>
                  )}
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 font-medium',
                      CATEGORY_STYLES[arc.category],
                    )}
                  >
                    {arc.category}
                  </span>
                </div>
                <span
                  className={cn(
                    'font-gambarino truncate text-xl leading-snug font-semibold',
                    isWatched
                      ? 'text-muted-foreground line-through'
                      : 'text-foreground',
                  )}
                >
                  {arc.title}
                </span>
                <div className="text-muted-foreground flex items-center gap-2 text-xs">
                  <span>Ep. {episodeDisplay}</span>
                  <span
                    className="inline-block size-1 rounded-full bg-current opacity-50"
                    aria-hidden="true"
                  />
                  <span>{epCount} eps</span>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                  isWatched
                    ? 'border-red-600 bg-red-600 text-white dark:border-red-400 dark:bg-red-400 dark:text-black'
                    : 'border-border',
                )}
              >
                {isWatched && (
                  <HugeiconsIcon icon={Tick02Icon} className="size-3.5" />
                )}
              </span>
            </button>
          )
        })}
      </div>

      {/* Original Visual Guide Carousel with Thumbnail Strip */}
      <div className="flex flex-col gap-4 rounded-xl border p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-base font-semibold">
              Original Visual Slides
            </span>
            <span className="text-muted-foreground text-xs">
              Slide {slideIndex + 1} of {SLIDES.length}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIndex((prev) =>
                  prev === 0 ? SLIDES.length - 1 : prev - 1,
                )
              }
              className="hover:bg-secondary/60 flex size-8 items-center justify-center rounded-md border transition-colors"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() =>
                setSlideIndex((prev) =>
                  prev === SLIDES.length - 1 ? 0 : prev + 1,
                )
              }
              className="hover:bg-secondary/60 flex size-8 items-center justify-center rounded-md border transition-colors"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" />
            </button>
          </div>
        </div>

        {/* Flush Stage with Overlay Controls */}
        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border">
          <img
            src={SLIDES[slideIndex]}
            alt={`Boruto Anime Guide slide ${slideIndex + 1}`}
            className="!my-0 block h-auto w-full"
          />
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() =>
              setSlideIndex((prev) =>
                prev === 0 ? SLIDES.length - 1 : prev - 1,
              )
            }
            className="bg-background/75 hover:bg-background/95 absolute top-1/2 left-2.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-sm transition-colors"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() =>
              setSlideIndex((prev) =>
                prev === SLIDES.length - 1 ? 0 : prev + 1,
              )
            }
            className="bg-background/75 hover:bg-background/95 absolute top-1/2 right-2.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-sm transition-colors"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" />
          </button>
        </div>

        {/* Clickable Filmstrip */}
        <div className="grid grid-cols-6 gap-2 p-1 sm:grid-cols-11">
          {SLIDES.map((src, idx) => {
            const active = idx === slideIndex
            return (
              <button
                key={src}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={cn(
                  'w-full overflow-hidden rounded-md border transition-all',
                  active
                    ? 'ring-2 ring-red-600 ring-offset-2 ring-offset-background dark:ring-red-400 opacity-100'
                    : 'opacity-50 hover:opacity-85',
                )}
              >
                <img
                  src={src}
                  alt={`Slide ${idx + 1} thumbnail`}
                  loading="lazy"
                  className="!my-0 block aspect-4/5 w-full object-cover"
                />
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
