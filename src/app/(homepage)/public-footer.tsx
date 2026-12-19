import { Footer } from './homepage';

// Scope homepage typography and colors to the footer on legacy pages.
export default function PublicFooter() {
  return (
    <div className="mn mn-public-footer">
      <Footer />
    </div>
  );
}
