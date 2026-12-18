import { Header } from './homepage';

// These pages reserve space for a fixed header and use their own body styles.
export default function PublicHeader() {
  return (
    <div className="mn mn-public-header font-spaceGrotesk">
      <Header />
    </div>
  );
}
