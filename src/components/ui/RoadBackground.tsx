// One tile of a winding road. It starts and ends straight down at the same spot (x = 600),
// so when the tile is repeated downwards the road continues without a break, however tall the section is.
const ROAD_PATH =
  "M600 -30 C 600 100 900 100 900 230 C 900 360 600 360 600 450 C 600 540 300 540 300 670 C 300 800 600 800 600 930";

const TILE_WIDTH = 1200;
const TILE_HEIGHT = 900;

/**
 * A faint winding road behind a whole section, with moving dashes in the middle (the dashes stand still
 * for visitors who prefer less motion). The road is repeated downwards, so it is there from the very top
 * to the very bottom. Only decoration: put it first inside a "relative overflow-hidden" section.
 */
export default function RoadBackground() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-0 h-full w-[1200px] max-w-none -translate-x-1/2"
    >
      <defs>
        <pattern id="road-tile" width={TILE_WIDTH} height={TILE_HEIGHT} patternUnits="userSpaceOnUse">
          {/* Road surface, a lighter strip in the middle, then the dashes */}
          <path d={ROAD_PATH} fill="none" strokeLinecap="butt" className="stroke-brand-700/[0.09]" strokeWidth="96" />
          <path d={ROAD_PATH} fill="none" strokeLinecap="butt" className="stroke-white/70" strokeWidth="84" />
          <path
            d={ROAD_PATH}
            fill="none"
            strokeWidth="5"
            strokeDasharray="26 22"
            className="road-dash stroke-accent-500/45"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#road-tile)" />
    </svg>
  );
}
