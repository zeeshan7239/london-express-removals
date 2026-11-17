import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { connectDB } from '@/lib/db/connect';
import Blog from '@/lib/models/Blog';
import { blogMatchQuery } from '@/lib/utils/locationLinks';

const MAX_POSTS = 3;

/**
 * "Moving to [Borough]? Read our area guide" — server component.
 * Lists up to 3 published blog posts: the location's relatedPosts first, then tag/slug matches.
 * Renders nothing if there are none or the database is unavailable.
 */
async function getPosts(location) {
  const curated = Array.isArray(location.relatedPosts) ? location.relatedPosts : [];
  const match = blogMatchQuery(location.slug);
  if (!curated.length && !match) return [];
  try {
    await connectDB();
    const pick = (p) => ({ title: p.title, slug: p.slug, excerpt: p.excerpt || '' });
    const result = [];
    const seen = new Set();
    const add = (p) => {
      if (!p || !p.slug || !p.title || seen.has(p.slug) || result.length >= MAX_POSTS) return;
      seen.add(p.slug);
      result.push(pick(p));
    };

    // 1. Curated posts from locations.js, in the order listed. Unknown or unpublished slugs are skipped.
    if (curated.length) {
      const found = await Blog.find({ published: true, slug: { $in: curated } })
        .select('title slug excerpt')
        .lean();
      const bySlug = new Map(found.map((p) => [p.slug, p]));
      curated.forEach((s) => add(bySlug.get(s)));
    }

    // 2. Existing tag/slug matches fill any remaining places (no duplicates).
    if (match && result.length < MAX_POSTS) {
      const matched = await Blog.find({ published: true, ...match })
        .select('title slug excerpt')
        .sort('-createdAt')
        .limit(MAX_POSTS + curated.length)
        .lean();
      matched.forEach(add);
    }
    return result;
  } catch (err) {
    console.error('Area guide fetch error:', err.message);
    return [];
  }
}

export default async function AreaGuide({ location }) {
  const posts = await getPosts(location);
  if (!posts.length) return null;

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container-wide max-w-4xl">
        <div className="flex items-center gap-2 mb-2 text-ember-600 text-sm font-bold uppercase tracking-wide">
          <BookOpen className="w-4 h-4" /> Area guide
        </div>
        <h2 className="font-display font-extrabold text-2xl lg:text-3xl text-ink-900 mb-6">
          Moving to {location.name}? Read our guides
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group block rounded-2xl border-2 border-ink-100 p-5 hover:border-ember-500 transition"
            >
              <div className="font-display font-bold text-ink-900 mb-1 group-hover:text-ember-600">{p.title}</div>
              {p.excerpt ? <p className="text-sm text-ink-600 line-clamp-2">{p.excerpt}</p> : null}
              <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-ember-600">
                Read the guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
