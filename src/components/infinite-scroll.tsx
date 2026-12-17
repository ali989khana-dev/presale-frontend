const rows = [
  {
    topic: 'Historical security incidents',
    images: ['binance', 'coinbase', 'equifax', 'microsoft']
  },
  {
    topic: 'Historical data breaches',
    images: ['23andme', 'linkedin', 'marriott', 'yahoo']
  },
  {
    topic: 'Quantum migration and research',
    images: ['bitcoin', 'ethereum', 'ibm', 'nist']
  },
  {
    topic: 'Post-quantum progress',
    images: ['apple', 'cloudflare', 'google-chrome', 'signal']
  }
];

export default function InfiniteScroll() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col items-start gap-1 overflow-hidden bg-gradient-to-r from-[#060B1D] to-[#151D37]"
    >
      {rows.map(({ topic, images }, row) => (
        <div
          key={topic}
          className={`flex h-[calc(25%-3px)] shrink-0 animate-scroll items-center motion-reduce:animate-none ${
            row % 2 ? 'reverse' : ''
          }`}
        >
          {/* Two identical halves keep the -50% translation seamless. */}
          {Array.from({ length: 8 }, (_, repeat) =>
            images.map(name => (
              <div
                key={`${repeat}-${name}`}
                className={`group relative mx-2 h-full aspect-[3/2] shrink-0 overflow-hidden rounded-2xl ${
                  row % 2 ? 'opacity-50 hover:opacity-100' : ''
                }`}
              >
                <img
                  src={`/images/hero-companies/${name}.webp`}
                  alt=""
                  width={768}
                  height={512}
                  className="size-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-2 text-center text-sm font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {topic}
                </span>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
}
