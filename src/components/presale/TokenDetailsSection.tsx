import { Card } from '@/components/ui/card';

const roadmapData = [
  {
    quarter: 'Q3 2025',
    number: '01',
    items: [
      'Public Beta of MetaVerify API',
      'Wallet-based verification live on',
      'Arbitrum Orbit',
      'Early access partnerships with creators & forums'
    ]
  },
  {
    quarter: 'Q4 2025',
    number: '02',
    items: [
      'Truth Score 2.0 with social signal aggregation',
      'Chrome extension for instant verification on major platforms',
      'Community DAO proposal system opens'
    ]
  },
  {
    quarter: 'Q1 2026',
    number: '03',
    items: [
      'Developer grant program launches',
      'Cross-chain verification pilots',
      'Support for video and audio-based credibility scoring'
    ]
  }
];

export default function Roadmap() {
  return (
    <section className="py-16 px-4 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Explore our Roadmap
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Charting the course toward a trust-first web. From API access to
            cross-chain verification, we&apos;re building the future of online
            credibility.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {roadmapData.map((phase, index) => (
            <Card
              key={index}
              className="bg-gray-800 border-gray-700 p-6 relative overflow-hidden"
            >
              {/* Background gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-orange-500/10"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                    {phase.quarter}
                  </div>
                  <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    {phase.number}
                  </div>
                </div>

                <ul className="space-y-3">
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
