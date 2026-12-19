import PublicFooter from '@/app/(homepage)/public-footer';

const WhitepaperLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="overflow-y-auto overflow-x-hidden h-dvh bg-black">
      {children}
      <PublicFooter />
    </main>
  );
};

export default WhitepaperLayout;

