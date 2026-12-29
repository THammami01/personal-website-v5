import type { Locale, Localized } from '@/i18n/locales';

/** The labels in German. They stay general on purpose: client work is confidential. */
const german = {
  Accounting: 'Buchhaltung',
  'Added under load': 'Kommt bei Last dazu',
  'Auto Scaling group': 'Auto-Scaling-Gruppe',
  'Background workers': 'Hintergrund-Worker',
  Database: 'Datenbank',
  'Forecasting models': 'Prognosemodelle',
  'From a template': 'Aus einer Vorlage',
  Images: 'Images',
  'Job queue': 'Warteschlange',
  'Load balancer': 'Load Balancer',
  'One forecast, from': 'Weg einer Prognose',
  Payments: 'Zahlungen',
  Product: 'Produkt',
  Server: 'Server',
  Servers: 'Server',
  'Spreads the requests': 'Verteilt die Anfragen',
  'Web app': 'Web-App',
  'upload to dashboard': 'bis zum Dashboard',
  '(at a high level)': '(vereinfacht)',
} as const;

type Translated = keyof typeof german;

/** Names stay the same in both languages. */
type Name = 'API' | 'Build' | 'Push' | 'Release';

type Label = Translated | Name;

const isTranslated = (label: Label): label is Translated => label in german;

type Point = readonly [x: number, y: number];

interface Box {
  x: number;
  y: number;
  width: number;
  name: Label;
  detail?: Label;
}

interface Line {
  from: Point;
  via?: readonly Point[];
  to: Point;
  arrow?: boolean;
  /** Part of the way of one forecast. */
  signal?: boolean;
}

interface Note {
  x: number;
  y: number;
  text: Label;
}

/** A dashed frame around boxes that belong together. */
interface Group {
  x: number;
  y: number;
  width: number;
  height: number;
  name: Label;
}

interface Layout {
  width: number;
  height: number;
  boxHeight: number;
  /** Font sizes of the name and of everything else. */
  fontSizes: readonly [name: number, detail: number];
  boxes: readonly Box[];
  groups: readonly Group[];
  lines: readonly Line[];
  notes: readonly Note[];
}

const description: Localized<string> = {
  en: 'Architecture diagram at a high level. One forecast goes from the web app to the API, through a job queue to a background worker and the forecasting models, and back to the API and the web app. The API is also connected to the accounting data, the database and the payments. The servers are in an Auto Scaling group behind a load balancer, all started from the same template. A release goes from a push through the build and the images to these servers.',
  de: 'Architekturdiagramm, vereinfacht. Eine Prognose geht von der Web-App zur API, durch eine Warteschlange zu einem Hintergrund-Worker und den Prognosemodellen und zurück zur API und zur Web-App. Die API ist außerdem mit den Buchhaltungsdaten, der Datenbank und den Zahlungen verbunden. Die Server stehen in einer Auto-Scaling-Gruppe hinter einem Load Balancer, alle aus derselben Vorlage gestartet. Ein Release geht von einem Push über den Build und die Images zu diesen Servern.',
};

/** From 48rem up, as wide as the text. */
const wide: Layout = {
  width: 640,
  height: 642,
  boxHeight: 52,
  fontSizes: [14, 12],
  boxes: [
    { x: 0, y: 28, width: 176, name: 'Accounting' },
    { x: 0, y: 120, width: 176, name: 'Database' },
    { x: 0, y: 212, width: 176, name: 'Payments' },
    { x: 232, y: 28, width: 176, name: 'Web app' },
    { x: 232, y: 120, width: 176, name: 'API' },
    { x: 232, y: 212, width: 176, name: 'Job queue' },
    { x: 232, y: 304, width: 176, name: 'Background workers' },
    { x: 464, y: 304, width: 176, name: 'Forecasting models' },
    { x: 0, y: 456, width: 176, name: 'Load balancer', detail: 'Spreads the requests' },
    { x: 246, y: 456, width: 183, name: 'Server', detail: 'From a template' },
    { x: 443, y: 456, width: 183, name: 'Server', detail: 'Added under load' },
    { x: 0, y: 590, width: 128, name: 'Push' },
    { x: 156, y: 590, width: 128, name: 'Build' },
    { x: 312, y: 590, width: 128, name: 'Images' },
    { x: 468, y: 590, width: 172, name: 'Servers' },
  ],
  groups: [{ x: 232, y: 424, width: 408, height: 98, name: 'Auto Scaling group' }],
  lines: [
    {
      from: [176, 54],
      via: [
        [204, 54],
        [204, 134],
      ],
      to: [232, 134],
      arrow: true,
    },
    { from: [176, 146], to: [232, 146] },
    {
      from: [176, 238],
      via: [
        [204, 238],
        [204, 158],
      ],
      to: [232, 158],
    },
    { from: [304, 80], to: [304, 120], arrow: true, signal: true },
    { from: [320, 172], to: [320, 212], arrow: true, signal: true },
    { from: [320, 264], to: [320, 304], arrow: true, signal: true },
    { from: [408, 330], to: [464, 330], arrow: true, signal: true },
    { from: [552, 304], via: [[552, 146]], to: [408, 146], arrow: true, signal: true },
    { from: [336, 120], to: [336, 80], arrow: true, signal: true },
    { from: [464, 50], to: [492, 50], signal: true },
    { from: [176, 482], to: [232, 482], arrow: true },
    { from: [128, 616], to: [156, 616], arrow: true },
    { from: [284, 616], to: [312, 616], arrow: true },
    { from: [440, 616], to: [468, 616], arrow: true },
  ],
  notes: [
    { x: 0, y: 14, text: 'Product' },
    { x: 504, y: 54, text: 'One forecast, from' },
    { x: 504, y: 70, text: 'upload to dashboard' },
    { x: 504, y: 86, text: '(at a high level)' },
    { x: 0, y: 410, text: 'Servers' },
    { x: 0, y: 576, text: 'Release' },
  ],
};

/** Below 48rem: one column, so that the text stays readable on a phone. */
const narrow: Layout = {
  width: 320,
  height: 754,
  boxHeight: 46,
  fontSizes: [13, 11],
  boxes: [
    { x: 0, y: 26, width: 172, name: 'Web app' },
    { x: 0, y: 102, width: 172, name: 'API' },
    { x: 0, y: 178, width: 172, name: 'Job queue' },
    { x: 0, y: 254, width: 172, name: 'Background workers' },
    { x: 0, y: 330, width: 172, name: 'Forecasting models' },
    { x: 214, y: 26, width: 106, name: 'Accounting' },
    { x: 214, y: 102, width: 106, name: 'Database' },
    { x: 214, y: 178, width: 106, name: 'Payments' },
    { x: 0, y: 424, width: 160, name: 'Load balancer', detail: 'Spreads the requests' },
    { x: 12, y: 526, width: 142, name: 'Server', detail: 'From a template' },
    { x: 166, y: 526, width: 142, name: 'Server', detail: 'Added under load' },
    { x: 0, y: 632, width: 160, name: 'Push' },
    { x: 184, y: 632, width: 136, name: 'Build' },
    { x: 184, y: 708, width: 136, name: 'Images' },
    { x: 0, y: 708, width: 160, name: 'Servers' },
  ],
  groups: [{ x: 0, y: 498, width: 320, height: 86, name: 'Auto Scaling group' }],
  lines: [
    {
      from: [214, 49],
      via: [
        [202, 49],
        [202, 110],
      ],
      to: [172, 110],
      arrow: true,
    },
    { from: [214, 122], to: [172, 122] },
    { from: [214, 201], via: [[202, 201]], to: [202, 122] },
    { from: [74, 72], to: [74, 102], arrow: true, signal: true },
    { from: [86, 148], to: [86, 178], arrow: true, signal: true },
    { from: [86, 224], to: [86, 254], arrow: true, signal: true },
    { from: [86, 300], to: [86, 330], arrow: true, signal: true },
    {
      from: [172, 353],
      via: [
        [190, 353],
        [190, 136],
      ],
      to: [172, 136],
      arrow: true,
      signal: true,
    },
    { from: [98, 102], to: [98, 72], arrow: true, signal: true },
    { from: [214, 262], to: [242, 262], signal: true },
    { from: [80, 470], to: [80, 498], arrow: true },
    { from: [160, 655], to: [184, 655], arrow: true },
    { from: [252, 678], to: [252, 708], arrow: true },
    { from: [184, 731], to: [160, 731], arrow: true },
  ],
  notes: [
    { x: 0, y: 12, text: 'Product' },
    { x: 214, y: 282, text: 'One forecast, from' },
    { x: 214, y: 297, text: 'upload to dashboard' },
    { x: 214, y: 312, text: '(at a high level)' },
    { x: 0, y: 412, text: 'Servers' },
    { x: 0, y: 620, text: 'Release' },
  ],
};

const HEAD = 7;

function Connector({ from, via = [], to, arrow = false, signal = false }: Line) {
  const [px, py] = via.at(-1) ?? from;
  const [x, y] = to;
  const dx = Math.sign(x - px);
  const dy = Math.sign(y - py);
  const [backX, backY] = [x - dx * HEAD, y - dy * HEAD];
  const end: Point = arrow ? [backX, backY] : to;
  const half = HEAD / 2;
  return (
    <g className={signal ? 'text-signal' : 'text-ink'}>
      <path
        d={`M${[from, ...via, end].map((point) => point.join(' ')).join('L')}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={signal ? 2 : 1}
      />
      {arrow && (
        <path
          d={`M${x} ${y}L${backX + dy * half} ${backY + dx * half}L${backX - dy * half} ${backY - dx * half}Z`}
          fill="currentColor"
        />
      )}
    </g>
  );
}

function Drawing({
  layout,
  locale,
  className,
}: {
  layout: Layout;
  locale: Locale;
  className: string;
}) {
  const { width, height, boxHeight, fontSizes, boxes, groups, lines, notes } = layout;
  const [nameSize, detailSize] = fontSizes;
  const t = (label: Label) => (locale === 'de' && isTranslated(label) ? german[label] : label);
  return (
    <svg
      role="img"
      aria-label={description[locale]}
      viewBox={`-1 -1 ${width + 2} ${height + 2}`}
      className={`w-full forced-colors:[--color-ink-2:CanvasText] forced-colors:[--color-ink:CanvasText] forced-colors:[--color-paper:Canvas] forced-colors:[--color-signal:Highlight] ${className}`}
    >
      {lines.map((line, i) => (
        <Connector key={i} {...line} />
      ))}
      {groups.map(({ x, y, width: groupWidth, height: groupHeight, name }) => (
        <g key={name}>
          <rect
            x={x}
            y={y}
            width={groupWidth}
            height={groupHeight}
            strokeDasharray="4 4"
            className="fill-none stroke-ink-2"
          />
          <text x={x + 12} y={y + detailSize + 8} fontSize={detailSize} className="fill-ink-2">
            {t(name)}
          </text>
        </g>
      ))}
      {boxes.map(({ x, y, width: boxWidth, name, detail }) => (
        <g key={`${x} ${y}`}>
          <rect x={x} y={y} width={boxWidth} height={boxHeight} className="fill-paper stroke-ink" />
          <text
            x={x + 12}
            y={y + boxHeight / 2 + (detail ? -4 : nameSize / 3)}
            fontSize={nameSize}
            className="fill-ink font-semibold"
          >
            {t(name)}
          </text>
          {detail && (
            <text
              x={x + 12}
              y={y + boxHeight / 2 + detailSize + 2}
              fontSize={detailSize}
              className="fill-ink-2"
            >
              {t(detail)}
            </text>
          )}
        </g>
      ))}
      {notes.map(({ x, y, text }) => (
        <text key={text} x={x} y={y} fontSize={detailSize} className="fill-ink-2">
          {t(text)}
        </text>
      ))}
    </svg>
  );
}

/** The way of one forecast through the product, the servers it runs on and the way of a release to them. */
export function ForecastDiagram({ locale }: { locale: Locale }) {
  return (
    <figure className="mt-8 clear-ground">
      <Drawing layout={wide} locale={locale} className="hidden md:block" />
      <Drawing layout={narrow} locale={locale} className="block max-w-[26rem] md:hidden" />
    </figure>
  );
}
