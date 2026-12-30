import Image from "next/image";

type ScreenshotName = "heatmap" | "popover" | "forecast" | "comparison" | "allowance" | "resets";

/** Real captures of the app. Files are @2x; `width`/`height` are the display size in points. */
const screenshots: Record<ScreenshotName, { src: string; width: number; height: number; alt: string }> = {
  heatmap: {
    src: "/screenshots/heatmap.png",
    width: 510,
    height: 243,
    alt: "A 90-day token heatmap. Blue cells show activity, gray cells show zero and outlined cells have no data. The selected day has 60,082 tokens.",
  },
  forecast: {
    src: "/screenshots/forecast.png",
    width: 340,
    height: 185,
    alt: "Codex has 30% left for the next 90 minutes and may run out in 30 minutes. The weekly limit has 42% left and a daily allowance of 14%.",
  },
  comparison: {
    src: "/screenshots/comparison.png",
    width: 530,
    height: 372,
    alt: "Compare accounts sorted by Most remaining, from Windsurf with 62% left to Codex with 30% left.",
  },
  allowance: {
    src: "/screenshots/allowance.png",
    width: 329,
    height: 158,
    alt: "Daily allowances of 14% for Codex and 11.6% for the Studio account in Claude Code.",
  },
  resets: {
    src: "/screenshots/resets.png",
    width: 158,
    height: 158,
    alt: "Upcoming resets shows the Codex five-hour limit, the time to reset and the percentage left.",
  },
  popover: {
    src: "/screenshots/popover.png",
    width: 396,
    height: 398,
    alt: "The UsageNow popover. Codex, on the Plus plan, has one weekly window with 58% left, resetting Tuesday at 20:53. Claude Code, on the Pro plan with Claude Opus 5 as the most recent model, has a 5-hour window with 63% left, resetting in 4 hours, and a weekly window with 61% left, resetting Saturday at 23:00, plus 95.2M tokens and 214 requests today. The footer says Updated just now.",
  },
};

export function Screenshot({ name, caption }: { name: ScreenshotName; caption?: string }) {
  const { src, width, height, alt } = screenshots[name];
  return (
    <figure className="screenshot" data-capture={name}>
      <Image src={src} width={width} height={height} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
