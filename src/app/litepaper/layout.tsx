import PublicHeader from '@/app/(homepage)/public-header';
import PublicFooter from '@/app/(homepage)/public-footer';

const LitepaperLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="overflow-y-auto overflow-x-hidden h-dvh bg-black">
      <PublicHeader />
      {children}
      <PublicFooter />
    </main>
  );
};

export default LitepaperLayout;
