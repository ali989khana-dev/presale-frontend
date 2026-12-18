import PublicHeader from '@/app/(homepage)/public-header';
import FooterMobile from '@/app/(homepage)/footer-mobile';

const LitepaperLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="overflow-y-auto overflow-x-hidden h-dvh bg-black">
      <PublicHeader />
      {children}
      <FooterMobile />
    </main>
  );
};

export default LitepaperLayout;
