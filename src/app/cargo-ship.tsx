const containers = [
  { label: "Code", x: 290, box: "fill-cargo-red", text: "fill-white" },
  { label: "Build", x: 490, box: "fill-cargo-yellow", text: "fill-ink" },
  { label: "Test", x: 690, box: "fill-cargo-cream", text: "fill-ink" },
  { label: "Deploy", x: 890, box: "fill-cargo-teal", text: "fill-white" },
];

const upperContainers = [
  { x: 390, box: "fill-cargo-teal" },
  { x: 590, box: "fill-cargo-red" },
  { x: 790, box: "fill-cargo-yellow" },
];

const ridges = [22, 46, 70, 94, 118, 142, 166];

function Container({ x, y, box }: { x: number; y: number; box: string }) {
  return (
    <g>
      <rect x={x} y={y} width={194} height={104} className={box} />
      {ridges.map((offset) => (
        <rect
          key={offset}
          x={x + offset}
          y={y + 12}
          width={6}
          height={80}
          className="fill-ink/10"
        />
      ))}
      <rect x={x} y={y} width={194} height={7} className="fill-white/35" />
      <rect x={x} y={y + 94} width={194} height={10} className="fill-ink/20" />
    </g>
  );
}

export function CargoShip() {
  return (
    <svg
      viewBox="0 0 1200 430"
      role="img"
      aria-label="A cargo ship carrying containers labelled Code, Build, Test and Deploy"
      className="block w-full"
    >
      {/* Bridge and funnel */}
      <rect x={130} y={52} width={46} height={70} className="fill-cargo-red" />
      <rect x={130} y={52} width={46} height={16} className="fill-ink" />
      <rect x={96} y={112} width={160} height={178} className="fill-white" />
      <rect x={96} y={112} width={26} height={178} className="fill-ink/10" />
      <rect x={84} y={104} width={184} height={14} className="fill-ink" />
      {[138, 176, 214].map((x) => (
        <g key={x} className="fill-sea">
          <rect x={x} y={136} width={26} height={24} />
          <rect x={x} y={186} width={26} height={16} />
          <rect x={x} y={226} width={26} height={16} />
        </g>
      ))}

      {upperContainers.map((c) => (
        <Container key={c.x} x={c.x} y={76} box={c.box} />
      ))}
      {containers.map((c) => (
        <g key={c.label}>
          <Container x={c.x} y={182} box={c.box} />
          <text
            x={c.x + 97}
            y={254}
            textAnchor="middle"
            className={`font-display text-[62px] font-bold ${c.text}`}
          >
            {c.label}
          </text>
        </g>
      ))}

      {/* Hull */}
      <path
        d="M52 286H1172C1150 330 1118 376 1084 430H110C78 390 60 340 52 286Z"
        className="fill-ink"
      />
      <path d="M52 286H1172L1166 300H54Z" className="fill-white/25" />
      <path
        d="M80 376H1118C1106 394 1095 412 1084 430H110C98 414 88 396 80 376Z"
        className="fill-cargo-red"
      />
    </svg>
  );
}

export function Water() {
  return (
    <svg
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="relative -mt-5 block h-5 w-full translate-y-px fill-sea sm:-mt-10 sm:h-10"
    >
      <path d="M0 14C100 -4 200 -4 300 14S500 32 600 14S800 -4 900 14S1100 32 1200 14V40H0Z" />
    </svg>
  );
}
