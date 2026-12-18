import FooterMobile from '@/app/(homepage)/footer-mobile';

const WhitepaperLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="overflow-y-auto overflow-x-hidden h-dvh bg-black">
      {children}
      <FooterMobile />
    </main>
  );
};

export default WhitepaperLayout;

