import type { CaseStudy } from "../content/types";

type Arch = CaseStudy["architecture"];
type NodeId = keyof Arch["nodes"];

// Positions en px sur une grille de 1168 × 488 (cartes de 176 × 72, écarts de 72 px).
const nodes: { id: NodeId; title: string; x: number; y: number; w?: number; lambda?: boolean }[] = [
  { id: "user", title: "", x: 0, y: 64 },
  { id: "api", title: "API Gateway", x: 248, y: 64 },
  { id: "upload", title: "λ request-upload", x: 496, y: 64, lambda: true },
  { id: "s3", title: "Amazon S3", x: 744, y: 64 },
  { id: "process", title: "λ process-document", x: 744, y: 232, lambda: true },
  { id: "textract", title: "Textract", x: 744, y: 400 },
  { id: "dynamo", title: "DynamoDB", x: 496, y: 232 },
  { id: "sqs", title: "SQS + DLQ", x: 992, y: 232 },
  { id: "notify", title: "λ notify → SNS", x: 992, y: 400, lambda: true },
  { id: "admin", title: "λ admin-documents", x: 496, y: 400, lambda: true },
  { id: "watch", title: "CloudWatch", x: 0, y: 400, w: 424 },
];

// [x1, y1, x2, y2] : de la sortie d'une carte à l'entrée de la suivante.
const arrows = [
  [176, 100, 246, 100], [424, 100, 494, 100], [672, 100, 742, 100], [832, 136, 230, 0],
  [744, 268, 674, 268], [920, 268, 990, 268], [832, 304, 398, 0], [1080, 304, 398, 0], [584, 400, 306, 0],
].map(([x1, y1, x2, y2]) => (y2 === 0 ? [x1, y1, x1, x2] : [x1, y1, x2, y2]));

const edgeLabels: { id: keyof Arch["edges"]; x: number; y: number }[] = [
  { id: "created", x: 844, y: 176 }, { id: "status", x: 680, y: 240 }, { id: "message", x: 924, y: 240 },
  { id: "ocr", x: 844, y: 344 }, { id: "review", x: 596, y: 344 },
];

export function ArchitectureDiagram({ t }: { t: Arch }) {
  return (
    <figure className="mt-10 rounded-xl border border-line bg-inset">
      {/* Mobile : le même flux, en liste ordonnée */}
      <ol className="space-y-2 p-5 md:hidden">
        {nodes.map((node) => (
          <li key={node.id} className={`rounded-lg border bg-surface px-4 py-3 text-sm ${node.lambda ? "border-accent" : "border-line"}`}>
            <b>{node.title || t.user}</b> <span className="text-fg-muted">· {t.nodes[node.id]}</span>
          </li>
        ))}
      </ol>
      {/* Desktop : schéma positionné */}
      <div className="hidden overflow-x-auto px-1 py-10 md:block">
        <div className="relative mx-auto h-[488px] w-[1168px]">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-[#6e7681]">
            <defs>
              <marker id="arrow-head" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" fill="currentColor" />
              </marker>
            </defs>
            {arrows.map(([x1, y1, x2, y2]) => (
              <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow-head)" />
            ))}
          </svg>
          {nodes.map((node) => (
            <div
              key={node.id}
              style={{ left: node.x, top: node.y, width: node.w ?? 176 }}
              className={`absolute flex h-[72px] flex-col items-center justify-center rounded-lg border bg-surface p-2 text-center text-sm ${node.lambda ? "border-accent" : "border-line"}`}
            >
              <b>{node.title || t.user}</b>
              <span className="text-[13px] text-fg-muted">{t.nodes[node.id]}</span>
            </div>
          ))}
          {edgeLabels.map((label) => (
            <span key={label.id} style={{ left: label.x, top: label.y }} className="absolute font-mono text-[13px] text-fg-muted">
              {t.edges[label.id]}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="border-t border-line-muted px-5 py-3.5 font-mono text-xs text-fg-muted">{t.caption}</figcaption>
    </figure>
  );
}
