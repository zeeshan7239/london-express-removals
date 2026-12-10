import { ExternalLink } from 'lucide-react';
import { siteConfig } from '@/lib/utils/siteConfig';

// No ratings, counts or review text are shown until real review text is provided.
export default function Testimonials() {
  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="container-wide">
        <div className="text-center max-w-xl mx-auto">
          <div className="section-eyebrow mb-3 mx-auto">Reviews</div>
          <h2 className="heading-display text-3xl lg:text-4xl mb-3">What customers say</h2>
          <p className="text-ink-600 leading-relaxed mb-6">
            Read what our customers have said about us on Google.
          </p>
          <a href={siteConfig.googleProfileUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            See our Google reviews <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
