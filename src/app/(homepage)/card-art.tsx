import { useId } from 'react';

export function ChainArt({ orbit }: { orbit: boolean }) {
  const prefix = useId();
  const hue = orbit ? '#36ceff' : '#ad89ff';
  const light = orbit ? '#74f6ff' : '#ffd492';
  const ref = (key: string) => 'url(#' + prefix + key + ')';
  return (
    <svg
      viewBox="0 0 800 282"
      className="block w-full"
      role="img"
      aria-label={
        orbit
          ? 'Arbitrum Orbit network with connected chains'
          : 'Concept illustration of a processor and quantum circuits'
      }
    >
      <defs>
        <radialGradient id={prefix + 'bg'}>
          <stop stopColor={orbit ? '#12539c' : '#482d88'} />
          <stop offset="1" stopColor="#050e21" />
        </radialGradient>
        <linearGradient id={prefix + 'metal'} x2="1" y2="1">
          <stop stopColor={light} />
          <stop offset=".27" stopColor="#173662" />
          <stop offset=".55" stopColor={hue} />
          <stop offset=".82" stopColor="#101d45" />
          <stop offset="1" stopColor={light} />
        </linearGradient>
        <pattern
          id={prefix + 'grid'}
          width="60"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 15 30 0 60 15 30 30Z"
            fill="none"
            stroke={hue}
            strokeOpacity=".14"
          />
        </pattern>
        <filter
          id={prefix + 'glow'}
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="800" height="282" fill={ref('bg')} />
      <rect width="800" height="282" fill={ref('grid')} />
      <g transform="translate(400 143)">
        {orbit ? (
          <>
            {[0, 1, 2].map(i => (
              <ellipse
                key={i}
                rx={226 + i * 46}
                ry={79 + i * 13}
                transform={`rotate(${i * 12 - 12})`}
                stroke={hue}
                strokeWidth="1.5"
                strokeOpacity=".6"
                strokeDasharray={i === 1 ? '4 6' : 'none'}
                fill="none"
              />
            ))}
            {[
              [-320, -64],
              [-221, 62],
              [-132, -85],
              [301, 49],
              [224, -72],
              [138, 84]
            ].map(([x, y]) => (
              <g key={x}>
                <path d={`M0 0 L${x} ${y}`} stroke={hue} strokeWidth="2" />
                <circle cx={x * 0.76} cy={y * 0.76} r="3.5" fill="white" />
                <g transform={`translate(${x} ${y})`}>
                  <circle r="29" fill={hue} opacity=".5" filter={ref('glow')} />
                  <path
                    d="M-26 -15 0 -29 26 -15V15L0 29 -26 15Z"
                    fill="#0b2555"
                    stroke={light}
                    strokeWidth="2"
                  />
                  <path d="M-26 -15 0 -1 26 -15 0 -29Z" fill={hue} />
                  <path d="M0 -1V29L26 15V-15Z" fill="#1677d9" />
                </g>
              </g>
            ))}
            {[22, 11, 0].map(i => (
              <path
                key={i}
                transform={`translate(0 ${i - 11})`}
                d="M0 -108 97 -54V54L0 108 -97 54V-54Z"
                fill="#092043"
                stroke={ref('metal')}
                strokeWidth="6"
              />
            ))}
            <g transform="translate(-64 -68)">
              <path
                d="M0 84 40 14Q43 8 50 8H69L13 105ZM24 112 83 8H106L45 115Z"
                fill="white"
              />
              <path
                d="M73 86 85 65 114 115H90ZM91 55 103 34 131 83 119 104Z"
                fill={hue}
              />
            </g>
          </>
        ) : (
          <>
            {[-1, 1].map(side => (
              <g key={side} transform={`scale(${side} 1)`}>
                {Array.from({ length: 17 }, (_, i) => {
                  const y = (i - 8) * 10,
                    x = 147 + (i % 4) * 18,
                    end = y * 1.85;
                  const d = `M96 ${y}H${x}L${x + Math.abs(end - y)} ${end}H415`;
                  return (
                    <g key={i}>
                      <path
                        d={d}
                        stroke={i % 4 === 0 ? light : hue}
                        strokeOpacity={i % 3 === 0 ? 0.95 : 0.45}
                        fill="none"
                        strokeWidth="1.6"
                      />
                      <circle cx={x} cy={y} r="3" fill={light} />
                      <circle
                        cx={305 + (i % 5) * 20}
                        cy={end}
                        r="3"
                        fill={hue}
                      />
                    </g>
                  );
                })}
              </g>
            ))}
            <g transform="rotate(-12)">
              {[0, 90, 180, 270].map(angle => (
                <path
                  key={angle}
                  transform={`rotate(${angle})`}
                  d="M-90 -110H90"
                  stroke={light}
                  strokeWidth="22"
                  strokeDasharray="5 5"
                />
              ))}
              {[102, 89, 73].map(r => (
                <rect
                  key={r}
                  x={-r}
                  y={-r}
                  width={2 * r}
                  height={2 * r}
                  rx="10"
                  stroke={ref('metal')}
                  strokeWidth="6"
                  fill="#0a1233"
                />
              ))}
              <rect x="-67" y="-67" width="134" height="134" fill={ref('bg')} />
              {[0, 60, 120].map(angle => (
                <ellipse
                  key={angle}
                  transform={`rotate(${angle})`}
                  rx="56"
                  ry="21"
                  fill="none"
                  stroke={light}
                  strokeWidth="2.5"
                />
              ))}
              <circle r="16" fill={light} filter={ref('glow')} />
              <circle r="7" fill="white" />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}

export function WalletArt() {
  return (
    <svg
      viewBox="0 0 420 250"
      role="img"
      aria-label="Illustrative wallet with Ethereum, USDC and USDT balances hidden"
      className="block w-full"
    >
      <defs>
        <linearGradient id="wallet-sky" x2="1" y2=".6">
          <stop stopColor="#0d6394" />
          <stop offset=".45" stopColor="#11264a" />
          <stop offset="1" stopColor="#422885" />
        </linearGradient>
      </defs>
      <rect width="420" height="250" fill="url(#wallet-sky)" />
      {[100, 132, 164, 196].map(r => (
        <circle
          key={r}
          r={r}
          cx="327"
          cy="49"
          stroke="#bfe6ff"
          opacity=".2"
          fill="none"
        />
      ))}
      <g transform="rotate(-6 210 125)">
        <rect
          x="72"
          y="23"
          width="276"
          height="270"
          rx="25"
          stroke="#9edfff"
          strokeWidth="2"
          fill="#08152b"
        />
        <text x="94" y="61" fill="white" fontSize="22" fontWeight="bold">
          My assets
        </text>
        <circle cx="277" cy="54" r="5" fill="#5ae6bd" />
        <text x="290" y="59" fill="#92bde9" fontSize="14">
          Wallet
        </text>
        {['ETH', 'USDC', 'USDT'].map((token, i) => (
          <g key={token} transform={`translate(86 ${76 + i * 53})`}>
            <rect width="248" height="46" rx="11" fill="#172b49" />
            <image
              href={
                '/images/icons/' + token.toLowerCase() + (i ? '.svg' : '.png')
              }
              x="10"
              y="7"
              width="32"
              height="32"
            />
            <text x="53" y="30" fontSize="18" fontWeight="600" fill="white">
              {token}
            </text>
            <text x="182" y="31" fontSize="21" fill="#a9c4eb">
              ••••
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
