type Kind = "dot" | "mail" | "phone" | "laptop" | "chat" | "user" | "fail" | "pass";
type Node = [kind: Kind, x: number, y: number];

const MESS: Node[][] = [
  [["phone", 97, 272], ["dot", 171, 309], ["fail", 245, 272]],
  [["mail", 208, 161], ["dot", 356, 161], ["dot", 579, 347], ["dot", 838, 198], ["fail", 987, 309]],
  [["laptop", 356, 123], ["dot", 505, 347], ["dot", 430, 421], ["dot", 356, 347], ["dot", 245, 384], ["fail", 505, 161]],
  [["mail", 727, 161], ["fail", 764, 384]],
  [["phone", 1160, 123], ["dot", 1061, 272], ["dot", 1061, 384], ["dot", 876, 421], ["fail", 1061, 161]],
];

const CLEAN: Node[][] = [
  [["user", 59, 199], ["phone", 211, 161], ["dot", 364, 161], ["mail", 516, 123], ["dot", 669, 161], ["chat", 821, 161], ["dot", 973, 199], ["pass", 1126, 161]],
  [["user", 59, 276], ["dot", 211, 276], ["phone", 364, 276], ["chat", 516, 314], ["dot", 669, 276], ["dot", 821, 276], ["dot", 973, 314], ["pass", 1126, 276]],
  [["user", 59, 352], ["laptop", 211, 352], ["dot", 364, 352], ["mail", 516, 390], ["dot", 669, 352], ["dot", 821, 352], ["chat", 973, 352], ["pass", 1126, 352]],
];

function Glyph({ node: [kind, x, y], ground }: { node: Node; ground: string }) {
  const cream = "#efefe3";
  if (kind === "dot") return <circle cx={x} cy={y} r="5" fill="#fff" />;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" fill={ground} />
      {kind === "mail" && (
        <>
          <rect x="-11" y="-9" width="22" height="18" rx="3" fill={cream} />
          <path d="M-10-6 0 2l10-8" fill="none" stroke={ground} strokeWidth="2" />
        </>
      )}
      {kind === "phone" && (
        <>
          <rect x="-7.5" y="-12" width="15" height="24" rx="3" fill={cream} />
          <path d="M-3 7.5h6" stroke={ground} strokeWidth="2" />
        </>
      )}
      {kind === "laptop" && (
        <>
          <rect x="-9" y="-9" width="18" height="13" rx="2" fill="none" stroke={cream} strokeWidth="2" />
          <rect x="-13" y="5" width="26" height="4" rx="1.5" fill={cream} />
        </>
      )}
      {kind === "chat" && (
        <>
          <path d="M-11-5a5 5 0 0 1 5-5H6a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-17z" fill={cream} />
          <path d="M-5 0h.1M0 0h.1M5 0h.1" stroke={ground} strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
      {kind === "user" && (
        <>
          <circle cy="-5" r="5" fill={cream} />
          <path d="M-9 10c0-11 18-11 18 0z" fill={cream} />
        </>
      )}
      {kind === "fail" && <path d="m-8-8 16 16M8-8-8 8" stroke="#ef3b36" strokeWidth="2.6" />}
      {kind === "pass" && (
        <>
          <circle r="15" fill="#5be878" />
          <path d="m-6 1 4 5 8-11" fill="none" stroke="#14351b" strokeWidth="4" />
        </>
      )}
    </g>
  );
}

function Tracks({ tracks, ground, stroke }: { tracks: Node[][]; ground: string; stroke: string }) {
  return (
    <>
      {tracks.map((track, index) => (
        <g key={index}>
          <polyline points={track.map(([, x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={stroke} strokeWidth="2" />
          {track.map((node) => (
            <Glyph key={`${node[1]}-${node[2]}`} node={node} ground={ground} />
          ))}
        </g>
      ))}
    </>
  );
}

export function Journeys() {
  return (
    <section className="bg-[var(--ss-band)] py-16 text-[var(--ss-cream)] @5xl:py-[180px]">
      <div className="ss-wrap">
        <div className="grid gap-8 @5xl:grid-cols-[1fr_456px]">
          <h2 className="ss-title">
            <span className="text-[#8f8f86]">
              Journeys didn&rsquo;t
              <br />
              get longer.
            </span>
            <br />
            They got tangled.
          </h2>
          <div className="space-y-6 text-lg leading-[26px] tracking-[-0.01em] @5xl:text-xl @5xl:leading-[26px]">
            <p>
              Every launch adds another branch, another owner, and another tool to check. Teams spend the week
              keeping old flows alive, checking work by hand and chasing approvals, while customers get
              whatever rule their segment happened to match.
            </p>
            <p>
              Signal works inside the tools you have and plots a path for each person. It learns from every
              reply, so the next message starts from what already worked. Launches stop starting over,
              and results keep building from one month to the next.
            </p>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#44443f] @5xl:mt-[52px]">
          <h3 className="px-5 pt-6 text-xl tracking-[-0.03em] text-[#8f8f86] @5xl:px-10 @5xl:pt-10 @5xl:text-2xl">
            Your journeys are a <span className="text-[var(--ss-coral)]">tangle</span>
          </h3>
          <svg
            viewBox="0 80 1200 405"
            className="block w-[1100px] max-w-none @5xl:w-full"
            role="img"
            aria-label="Customer paths crossing each other and ending in failed steps"
          >
            <Tracks tracks={MESS} ground="var(--ss-band)" stroke="#45453f" />
          </svg>
        </div>
        <div className="mt-2 rounded-3xl bg-[var(--ss-cobalt)] pb-6 @5xl:pb-0">
          <h3 className="px-5 pt-6 text-xl tracking-[-0.03em] text-[#a9b6ff] @5xl:px-10 @5xl:pt-10 @5xl:text-2xl">
            Straighten them with <span className="text-white">Signal</span>
          </h3>
          <svg
            viewBox="0 80 1200 412"
            className="block w-full"
            role="img"
            aria-label="Three clear customer paths, each ending in a completed step"
          >
            <Tracks tracks={CLEAN} ground="var(--ss-cobalt)" stroke="#dfe4ff" />
          </svg>
        </div>
      </div>
    </section>
  );
}
