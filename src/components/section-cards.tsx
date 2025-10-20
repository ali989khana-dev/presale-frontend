import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

type CardData = {
  heading: string;
  datum: string;
  img?: { src: string; width: number; height: number };
};

type ActionButton = {
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
};

type SectionCardsProps = {
  heading: string;
  CardData: CardData[];
  maxCols?: number;
  actionButtons?: ActionButton[];
};

export function SectionCards({
  heading,
  CardData,
  maxCols = 3,
  actionButtons = []
}: SectionCardsProps) {
  return (
    <div className="lg:px-6 px-4 flex flex-col gap-4">
      <div className="flex justify-between items-baseline">
        <h1 className="text-xl font-bold">{heading}</h1>
        <div className="flex gap-2">
          {actionButtons.map((d, i) => (
            <Button
              key={i}
              variant="outline"
              size="sm"
              onClick={d?.onClick}
              className="cursor-pointer"
            >
              {d?.icon} {d?.text}
            </Button>
          ))}
        </div>
      </div>
      <div
        className={cn(
          `@xl/main:grid-cols-${maxCols}`,
          '*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-3 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs'
        )}
      >
        {CardData.map(d => (
          <DatumCard key={d.heading} {...d} />
        ))}
      </div>
    </div>
  );
}

function DatumCard({
  heading,
  datum,
  img
}: {
  heading: string;
  datum: string;
  img?: { src: string; width: number; height: number };
}) {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{heading}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {datum}
        </CardTitle>
        <CardAction>{img && <Image {...img} alt="dash_tab_pic" />}</CardAction>
      </CardHeader>
    </Card>
  );
}
