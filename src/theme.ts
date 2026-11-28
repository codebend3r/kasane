import type { PressableStateCallbackType, TextStyle } from "react-native";
import type { ArcSegment } from "@/data/arcLayout";
import type { SeriesBadge } from "@/types";

export const FONT = {
  regular: "SpaceGrotesk_400Regular",
  medium: "SpaceGrotesk_500Medium",
  semibold: "SpaceGrotesk_600SemiBold",
  bold: "SpaceGrotesk_700Bold",
  display: "ZenTokyoZoo_400Regular",
} as const;

/**
 * Every colour the app ships, named by role. Extracted from the hex literals
 * that were previously inlined across `app/` and `src/components/`; the values
 * are unchanged, so adopting a token is always a pure refactor.
 *
 * New UI reads from here. Never introduce a fresh hex literal in a component.
 */
export const COLOR = {
  /** App background and the Stack `contentStyle`. */
  background: "#0c0c0e",
  /** Cards, pills, and the account chip. */
  surface: "#17181b",
  /** Raised blocks that need to separate from `surface`. */
  surfaceRaised: "#2a2a2a",
  /** Tinted background for notice banners (cyan-shifted). */
  surfaceNotice: "#14212a",
  /** Barely-lifted panel: the side menu drawer. */
  surfaceSubtle: "#0f1013",
  /** Tinted background for a `danger`-accented callout. */
  surfaceCallout: "#241815",
  /** Hairline dividers and input borders. */
  border: "#2a2c30",
  /** Edge of a panel that floats over the page, like the side menu. */
  borderSubtle: "#22242a",
  /** Outline of an unselected control, such as an unchecked checkbox. */
  borderControl: "#3a3d42",
  /** Neutral box behind a cover image while it loads. */
  coverPlaceholder: "#222222",
  /** Poster box in a grid tile before its art resolves. */
  tilePlaceholder: "#1f2024",
  /** Unfilled remainder of a progress bar. */
  progressTrack: "#1a1a1a",

  /** Headings and primary body copy. */
  textPrimary: "#f5f5f5",
  /** Supporting copy under a heading. */
  textSecondary: "#cfd2d6",
  /** Labels, metadata, uppercase eyebrow text. */
  textMuted: "#9aa0a6",
  /** Input placeholders and the lowest-emphasis text. */
  textFaint: "#6b7177",
  /** Text sitting on a bright fill: arc segments, badges, popovers. */
  textOnBright: "#000000",

  /**
   * Brand cyan: links, active state, focus. With `sideManga` coral and
   * `textPrimary` white it makes up the three colours of the logo.
   */
  accent: "#5cdfff",
  /** Accent laid over cover art, where the art must still read through. */
  accentTranslucent: "rgba(92, 223, 255, 0.92)",
  /** Advisory state: "arcs behind", "auto-estimated", "no mapping". */
  notice: "#ffd65c",
  /** Error text. Shares its value with `ARC_COLORS[1]`, which is unrelated. */
  danger: "#ff7c5c",
  /** Confirmed state: the MAPPED badge, "caught up", a resolved lookup. */
  success: "#5cff9d",

  /** Identifies the anime side: its badge, progress band, and rail. */
  sideAnime: "#5cdfff",
  /** Informational highlight: the MAPPED badge, an active view toggle. */
  highlight: "#5cdfff",
  /** Identifies the manga side: its badge, progress band, and rail. */
  sideManga: "#ff7c5c",

  /** Black strip behind a volume's label block. */
  coverBackdrop: "#000000",
  /** Reserves a side rule's width on an item that is not the active one. */
  borderInactive: "transparent",
  /** Hairline outline around a volume cover. */
  coverBorder: "#ffffff",
  /** Dimmer behind the side menu drawer. */
  scrim: "#000000cc",
  /** Dimmer behind a bottom sheet. */
  scrimSheet: "rgba(0,0,0,0.55)",
  /** Dims the not-yet-consumed part of the rail and the pie. */
  overlayUnconsumed: "rgba(12,12,14,0.55)",
} as const;

/** Fill of the badge naming which sides a series has. */
export const BADGE_COLOR: Record<SeriesBadge, string> = {
  // White is where the logo's cyan and coral overlap, and it keeps this badge
  // apart from `anime-only`, which shares its cyan with the accent.
  both: COLOR.textPrimary,
  "manga-only": COLOR.sideManga,
  "anime-only": COLOR.sideAnime,
};

/**
 * Categorical palette for arc segments, indexed by arc position and wrapped with
 * `%`. Shared by `EpisodeChapterRail` and `EpisodeChapterPie` so the same arc is
 * the same colour in both; do not reorder, and do not fork a second copy.
 */
export const ARC_COLORS = [
  "#7c5cff",
  "#ff7c5c",
  "#5cff9d",
  "#ffd65c",
  "#5cdfff",
  "#ff5c9d",
  "#9dff5c",
  "#ff9d5c",
] as const;

/**
 * Fill and text colour of one arc segment in the rail or the pie. Adapted arcs
 * take their `ARC_COLORS` slot by catalog position; unadapted arcs and the
 * unmapped tail are grey.
 */
export const arcColors = (
  segment: Pick<ArcSegment, "arcIndex" | "adapted">,
): { fill: string; text: string } =>
  segment.adapted && segment.arcIndex !== null
    ? {
        fill: ARC_COLORS[segment.arcIndex % ARC_COLORS.length],
        text: COLOR.textOnBright,
      }
    : { fill: COLOR.surfaceRaised, text: COLOR.textMuted };

/**
 * The one press feedback every `Pressable` uses: dim while pressed, a little
 * on hover. Spread into a style callback: `(state) => [styles.x, pressFeedback(state)]`.
 */
export const pressFeedback = ({
  pressed,
  hovered,
}: PressableStateCallbackType): { opacity: number } => ({
  opacity: pressed ? 0.7 : hovered ? 0.9 : 1,
});

/** Films sit outside the arc sequence and always render in this colour. */
export const MOVIE_COLOR = "#5cdfff";

/** Windows narrower than this get the phone layout. */
export const NARROW_WIDTH = 700;

/** How long a press on an arc bar or slice must last to open the arc. */
export const LONG_PRESS_MS = 320;

/**
 * Spacing scale for grid `gap` and container `padding`. The repo does not use
 * margins, so these properties carry all layout spacing. `mdl` and `lgx` are
 * the in-between steps existing controls rely on; the `page*` steps pad the
 * ends of scrolling screens.
 */
export const SPACE = {
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  mdl: 10,
  lg: 12,
  lgx: 14,
  xl: 16,
  xxl: 20,
  xxxl: 24,
  page: 32,
  pageEnd: 40,
  pageEndTall: 48,
} as const;

/** Clearance above the footer, so it sits well apart from the last section. */
export const FOOTER_OFFSET = 160;

/**
 * Text styles repeated across screens. Spread one into a `StyleSheet` entry and
 * add the colour: `eyebrow: { ...TEXT.eyebrow, color: COLOR.accent }`.
 */
export const TEXT = {
  /** Small uppercase label above a heading. */
  eyebrow: {
    fontFamily: FONT.bold,
    fontSize: 11,
    letterSpacing: 1.8,
    textTransform: "uppercase",
  },
  /** Label on a filled or outlined button. */
  buttonLabel: {
    fontFamily: FONT.bold,
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  /** Label on a filter chip or toggle. */
  chipLabel: {
    fontFamily: FONT.bold,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  /** Heading of a section within a screen. */
  sectionTitle: { fontFamily: FONT.bold, fontSize: 20, letterSpacing: -0.4 },
  /** Heading of a home-screen block or a form panel. */
  blockTitle: { fontFamily: FONT.bold, fontSize: 22, letterSpacing: -0.4 },
  /** Heading of a catalog screen. */
  pageTitle: { fontFamily: FONT.bold, fontSize: 24, letterSpacing: -0.4 },
} satisfies Record<string, TextStyle>;
