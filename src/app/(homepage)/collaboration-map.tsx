import { useId, useState } from 'react';
import { TESTIMONIALS_MOBILE as reviews } from '@/constants/testimonials';

function person(index: number, x: number, y: number, r: number) {
  const { avatar, name } = reviews[index];
  return {
    name: name.replace('阿水', ''),
    x,
    y,
    r,
    image: avatar,
    color: '#6894ca',
    portrait: true
  };
}
function publisher(
  name: string,
  x: number,
  y: number,
  r: number,
  color: string
) {
  return {
    name,
    x,
    y,
    r,
    color,
    portrait: false,
    image:
      '/images/platforms/' + name.toLowerCase().replace(/[. ]/g, '') + '.png'
  };
}
const nodes = {
  hub: {
    name: 'Metanews',
    x: 578,
    y: 434,
    r: 97,
    image: '/images/home/brand.png',
    color: '#51bdff',
    portrait: true
  },
  aisar: person(0, 194, 125, 63),
  bitcoin: {
    name: 'Bitcoin.com',
    x: 534,
    y: 102,
    r: 82,
    color: '#ff9800',
    portrait: false,
    image: ''
  },
  white: person(1, 791, 128, 56),
  block: publisher('The Block', 982, 116, 47, '#20aa90'),
  bein: publisher('BeInCrypto', 151, 310, 47, '#8853eb'),
  jack: person(7, 368, 280, 67),
  desk: publisher('CoinDesk', 700, 264, 51, '#ffc420'),
  aly: person(2, 961, 316, 68),
  bao: person(6, 114, 492, 49),
  decrypt: publisher('Decrypt', 799, 453, 61, '#5379ee'),
  ukong: person(8, 1004, 532, 42),
  bank: publisher('Bankless', 390, 551, 54, '#e44a53'),
  borch: person(5, 256, 691, 57),
  brass: person(3, 883, 702, 63),
  today: publisher('U.Today', 89, 749, 44, '#258ab8'),
  magazine: publisher('Bitcoin Magazine', 461, 790, 57, '#f58b29'),
  iko: person(4, 700, 795, 47)
};
type Key = keyof typeof nodes;
const edges: [Key, Key][] = [
  ['hub', 'bitcoin'],
  ['hub', 'jack'],
  ['hub', 'aly'],
  ['hub', 'decrypt'],
  ['hub', 'brass'],
  ['hub', 'bank'],
  ['aisar', 'bitcoin'],
  ['aisar', 'jack'],
  ['aisar', 'bein'],
  ['bitcoin', 'white'],
  ['bitcoin', 'desk'],
  ['bitcoin', 'jack'],
  ['white', 'block'],
  ['white', 'desk'],
  ['block', 'aly'],
  ['bein', 'jack'],
  ['bein', 'bao'],
  ['jack', 'bao'],
  ['jack', 'bank'],
  ['desk', 'decrypt'],
  ['aly', 'decrypt'],
  ['aly', 'ukong'],
  ['decrypt', 'ukong'],
  ['decrypt', 'brass'],
  ['ukong', 'brass'],
  ['brass', 'iko'],
  ['iko', 'magazine'],
  ['magazine', 'borch'],
  ['magazine', 'bank'],
  ['iko', 'bank'],
  ['bank', 'borch'],
  ['borch', 'today'],
  ['today', 'bao']
];
export default function CollaborationMap() {
  const id = useId();
  const [active, setActive] = useState<Key | null>(null);
  return (
    <figure className="mn-map">
      <svg
        viewBox="0 0 1100 918"
        role="img"
        aria-label="Illustrative network of creators and publishers around Metanews"
      >
        <defs>
          <radialGradient id={id + 'light'}>
            <stop stopColor="#429fff" stopOpacity=".43" />
            <stop offset="1" stopColor="#3564bc" stopOpacity="0" />
          </radialGradient>
          <clipPath id={id + 'crop'}>
            <circle r="1" />
          </clipPath>
        </defs>
        <circle
          cx={nodes.hub.x}
          cy={nodes.hub.y}
          r="380"
          fill={`url(#${id}light)`}
        />
        {edges.map(([a, b], i) => {
          const start = nodes[a],
            end = nodes[b],
            main = a === 'hub',
            lit = active === a || active === b;
          const distance = Math.hypot(start.x - end.x, start.y - end.y);
          return (
            <g
              key={a + b}
              transform={`translate(${start.x} ${start.y}) rotate(${
                (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI
              })`}
              opacity={active && !lit ? 0.22 : 1}
            >
              <path
                d={`M0 0H${distance}`}
                stroke={lit ? '#ffb949' : '#55afff'}
                strokeOpacity={main || lit ? 0.45 : 0.2}
                strokeWidth={main ? 11 : 7}
              />
              <path
                d={`M0 0H${distance}`}
                stroke={lit ? '#ffe1a2' : main ? '#9cdcff' : '#86afe6'}
                strokeWidth={main || lit ? 4 : 2.3}
              />
              <circle
                className="mn-signal"
                r={main ? 4.8 : 3.5}
                fill={lit ? '#ffdf87' : '#dcf8ff'}
                cx={distance / 2}
                style={
                  {
                    animationDelay: -i * 1.71 + 's',
                    animationDuration: 3 + distance / 105 + 's',
                    '--travel': distance + 'px'
                  } as React.CSSProperties
                }
              />
            </g>
          );
        })}
        {(Object.keys(nodes) as Key[]).map(key => {
          const { x, y, r, color, portrait, image, name } = nodes[key];
          const width = Math.max(76, name.length * 11 + 24);
          return (
            <g
              key={key}
              transform={`translate(${x} ${y})`}
              onPointerEnter={() => setActive(key)}
              onPointerLeave={() => setActive(null)}
            >
              <g className="mn-node">
                <circle
                  r={r}
                  fill="#09132c"
                  stroke={active === key ? 'white' : color}
                  strokeWidth="3"
                />
                <circle r={r - 6} fill={color} />
                {image ? (
                  <g
                    transform={`scale(${portrait ? r - 6 : r * 0.48})`}
                    style={portrait ? undefined : { mixBlendMode: 'screen' }}
                    clipPath={portrait ? `url(#${id}crop)` : undefined}
                  >
                    <image
                      href={image}
                      x="-1"
                      y="-1"
                      width="2"
                      height="2"
                      preserveAspectRatio={
                        portrait ? 'xMidYMid slice' : 'xMidYMid meet'
                      }
                    />
                  </g>
                ) : (
                  <text
                    textAnchor="middle"
                    y="31"
                    fill="white"
                    fontSize="96"
                    fontWeight="bold"
                  >
                    ₿
                  </text>
                )}
              </g>
              {key !== 'hub' && (
                <g transform={`translate(0 ${r + 24})`}>
                  <g className="mn-map-label">
                    <rect
                      x={-width / 2}
                      y="-17"
                      width={width}
                      height="34"
                      rx="8"
                      fill="#0b162f"
                      stroke={color}
                      strokeWidth="1.5"
                    />
                    <text
                      y="7"
                      textAnchor="middle"
                      fontWeight="600"
                      fontSize="19"
                      fill="white"
                    >
                      {name}
                    </text>
                  </g>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>
        Illustrative connections. No partnership or endorsement implied.
      </figcaption>
    </figure>
  );
}
