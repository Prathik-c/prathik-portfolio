/**
 * 3x2 (6-piece) interlocking SVG jigsaw geometry.
 *
 * Generates:
 * 1. Normalized [0..1]x[0..1] paths for `clipPathUnits="objectBoundingBox"`
 *    so any full-screen hero container splits into 6 mathematically exact
 *    interlocking fragments.
 * 2. 1000x1000 viewBox paths for crisp SVG border rendering.
 * 3. Safe inner bounding boxes (`safeBox`) guaranteed clear of all inward
 *    sockets so story text is never cut by tabs or sockets.
 */

export type TabDir = -1 | 0 | 1;

export interface SafeBox {
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

export interface StoryPieceMeta {
  id: string;
  index: number;
  row: number;
  col: number;
  /** Center of the cell in percentage [0..100] */
  cxPct: number;
  cyPct: number;
  /** Subtle visual center offset when tabs protrude on top or bottom */
  centerBiasYPct: number;
  /** SVG path in normalized [0..1] coordinates for objectBoundingBox clipPath */
  clipPathD: string;
  /** SVG path in 1000x1000 coordinates for crisp border stroke */
  borderPathD: string;
  /** Safe readable box inside this piece (in % of the piece's own full-stage box) */
  safeBox: SafeBox;
  /** Story assignment */
  pieceLabel: string;
  storyTitle: string;
  projectSlug?: "sentinelai" | "interview-analyzer" | "quiz-battle";
  /** Spread-out transform for the BREAK phase (in % of viewport + deg) */
  spread: {
    xPct: number;
    yPct: number;
    rotate: number;
    rotateX: number;
    rotateY: number;
    z: number;
    scale: number;
  };
}

const COLS = 3;
const ROWS = 2;

// 1 interior horizontal seam across 3 columns
const H_TABS: TabDir[][] = [[1, -1, 1]];

// 2 rows x 2 interior vertical seams
const V_TABS: TabDir[][] = [
  [1, -1],
  [-1, 1],
];

function fmt(n: number): string {
  return Number(n.toFixed(5)).toString();
}

/**
 * Generates cubic Bezier commands from (x0, y0) to (x1, y1) in arbitrary coordinate space.
 * `tabDepth` is in the same coordinate units as x/y.
 */
function buildJigsawEdge(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  dir: TabDir,
  tabDepth: number
): string {
  if (dir === 0) {
    return `L ${fmt(x1)} ${fmt(y1)}`;
  }

  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const tx = dx / len;
  const ty = dy / len;

  // Outward normal for clockwise traversal
  const nx = ty * dir;
  const ny = -tx * dir;

  const pt = (u: number, v: number) =>
    `${fmt(x0 + dx * u + nx * tabDepth * v)} ${fmt(y0 + dy * u + ny * tabDepth * v)}`;

  return [
    `L ${pt(0.36, 0)}`,
    `C ${pt(0.41, -0.02)}, ${pt(0.41, 0.25)}, ${pt(0.37, 0.43)}`,
    `C ${pt(0.32, 0.72)}, ${pt(0.37, 1.0)}, ${pt(0.5, 1.0)}`,
    `C ${pt(0.63, 1.0)}, ${pt(0.68, 0.72)}, ${pt(0.63, 0.43)}`,
    `C ${pt(0.59, 0.25)}, ${pt(0.59, -0.02)}, ${pt(0.64, 0)}`,
    `L ${fmt(x1)} ${fmt(y1)}`,
  ].join(" ");
}

function buildPiecePath(
  x: number,
  y: number,
  w: number,
  h: number,
  top: TabDir,
  right: TabDir,
  bottom: TabDir,
  left: TabDir,
  tabDepthX: number,
  tabDepthY: number
): string {
  const x0 = x;
  const y0 = y;
  const x1 = x + w;
  const y1 = y + h;

  return [
    `M ${fmt(x0)} ${fmt(y0)}`,
    buildJigsawEdge(x0, y0, x1, y0, top, tabDepthY),
    buildJigsawEdge(x1, y0, x1, y1, right, tabDepthX),
    buildJigsawEdge(x1, y1, x0, y1, bottom, tabDepthY),
    buildJigsawEdge(x0, y1, x0, y0, left, tabDepthX),
    "Z",
  ].join(" ");
}

const PIECE_ASSIGNMENTS: Array<{
  pieceLabel: string;
  storyTitle: string;
  projectSlug?: "sentinelai" | "interview-analyzer" | "quiz-battle";
  spread: StoryPieceMeta["spread"];
}> = [
  {
    pieceLabel: "PIECE 01",
    storyTitle: "Prathik C",
    spread: { xPct: -8, yPct: -8, rotate: -6, rotateX: 16, rotateY: 22, z: 95, scale: 0.84 },
  },
  {
    pieceLabel: "PIECE 02",
    storyTitle: "How I Build",
    spread: { xPct: 0, yPct: -10, rotate: 4, rotateX: 22, rotateY: -8, z: -130, scale: 0.84 },
  },
  {
    pieceLabel: "PIECE 03",
    storyTitle: "SentinelAI",
    projectSlug: "sentinelai",
    spread: { xPct: 8, yPct: -7.5, rotate: 7, rotateX: 14, rotateY: -24, z: 120, scale: 0.84 },
  },
  {
    pieceLabel: "PIECE 04",
    storyTitle: "AI Interview Analyzer",
    projectSlug: "interview-analyzer",
    spread: { xPct: -8.5, yPct: 8, rotate: 6, rotateX: 18, rotateY: 25, z: -150, scale: 0.84 },
  },
  {
    pieceLabel: "PIECE 05",
    storyTitle: "Quiz Battle",
    projectSlug: "quiz-battle",
    spread: { xPct: 0.5, yPct: 9.5, rotate: -5, rotateX: 20, rotateY: 10, z: 80, scale: 0.84 },
  },
  {
    pieceLabel: "PIECE 06",
    storyTitle: "Technical Skills",
    spread: { xPct: 8, yPct: 8, rotate: -7, rotateX: 12, rotateY: -20, z: -90, scale: 0.84 },
  },
];

function createSixPieces(): StoryPieceMeta[] {
  const pieces: StoryPieceMeta[] = [];
  const cellW = 1 / COLS; // 0.33333
  const cellH = 1 / ROWS; // 0.5

  // Tab protrusion depth in normalized [0..1] units
  const tabDepthX = 0.044;
  const tabDepthY = 0.064;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const idx = r * COLS + c;
      const top: TabDir = r === 0 ? 0 : (H_TABS[r - 1][c] as TabDir);
      const right: TabDir = c === COLS - 1 ? 0 : (V_TABS[r][c] as TabDir);
      const bottom: TabDir = r === ROWS - 1 ? 0 : ((-H_TABS[r][c]) as TabDir);
      const left: TabDir = c === 0 ? 0 : ((-V_TABS[r][c - 1]) as TabDir);

      const x = c * cellW;
      const y = r * cellH;

      // Safe inset clears any inward socket (-1) plus comfortable breathing room
      const padLeft = (left === -1 ? tabDepthX + 0.02 : 0.024) * 100;
      const padRight = (right === -1 ? tabDepthX + 0.02 : 0.024) * 100;
      const padTop = (top === -1 ? tabDepthY + 0.02 : 0.028) * 100;
      const padBottom = (bottom === -1 ? tabDepthY + 0.02 : 0.028) * 100;

      // Bias vertical centering slightly when an outward tab (+1) protrudes on top or bottom
      const centerBiasYPct =
        (top === 1 ? tabDepthY * 45 : 0) - (bottom === 1 ? tabDepthY * 45 : 0);

      const meta = PIECE_ASSIGNMENTS[idx];

      pieces.push({
        id: `story-piece-${idx}`,
        index: idx,
        row: r,
        col: c,
        cxPct: (x + cellW / 2) * 100,
        cyPct: (y + cellH / 2) * 100,
        centerBiasYPct,
        clipPathD: buildPiecePath(x, y, cellW, cellH, top, right, bottom, left, tabDepthX, tabDepthY),
        borderPathD: buildPiecePath(
          x * 1000,
          y * 1000,
          cellW * 1000,
          cellH * 1000,
          top,
          right,
          bottom,
          left,
          tabDepthX * 1000,
          tabDepthY * 1000
        ),
        safeBox: {
          leftPct: x * 100 + padLeft,
          topPct: y * 100 + padTop,
          widthPct: cellW * 100 - padLeft - padRight,
          heightPct: cellH * 100 - padTop - padBottom,
        },
        pieceLabel: meta.pieceLabel,
        storyTitle: meta.storyTitle,
        projectSlug: meta.projectSlug,
        spread: meta.spread,
      });
    }
  }

  return pieces;
}

export const SIX_PUZZLE_PIECES = createSixPieces();
