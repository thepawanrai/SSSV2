import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info, Share2 } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { BlogCard } from '../components/ui/Cards';
import { PrimaryButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';

interface RemoteBlog {
  slug: string;
  title: string;
  titleNote?: string;
  category: string;
  statusLabel?: string;
  status?: string;
  readTime: string;
  excerpt: string;
  featuredImage?: string;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
  disclaimer?: string;
  isFeatured?: boolean;
  sections?: { heading: string; body: string }[];
  content?: string;
}

function mapToCard(item: RemoteBlog): BlogArticle {
  return {
    slug: item.slug,
    title: item.title,
    titleNote: item.titleNote,
    category: item.category || 'Solar Guides',
    status: item.statusLabel || item.status || 'Guide',
    readTime: item.readTime || '5 min read',
    excerpt: item.excerpt,
    image: item.featuredImage || item.image || BLOG_ARTICLES[0].image,
    sections:
      item.sections && item.sections.length > 0
        ? item.sections
        : item.content
          ? [{ heading: 'Overview', body: item.content }]
          : [],
    disclaimer: item.disclaimer,
  };
}

export function BlogListingPage() {
  const [articles, setArticles] = useState<BlogArticle[]>(BLOG_ARTICLES);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('q', search.trim());
    if (selectedCategory !== 'All') params.set('category', selectedCategory);

    fetch(`/api/v1/blogs?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.dbConnected && Array.isArray(d.items)) {
          setArticles(d.items.map(mapToCard));
        } else {
          // Local filter over Part 1 starter articles when DB is not connected yet
          const filtered = BLOG_ARTICLES.filter((a) => {
            const catMatch = selectedCategory === 'All' || a.category === selectedCategory;
            const qMatch =
              !search.trim() ||
              a.title.toLowerCase().includes(search.toLowerCase()) ||
              a.excerpt.toLowerCase().includes(search.toLowerCase());
            return catMatch && qMatch;
          });
          setArticles(filtered);
        }
      })
      .catch(() => {});
  }, [search, selectedCategory]);

  const categories = [
    'All',
    'Hospitality & Commercial',
    'Commercial Solar',
    'Buyer Guide',
    'Policy & Consumer Guide',
  ];

  return (
    <>
      <SeoMeta
        title="Solar Blog & Buyer Guides - Lucknow"
        description="Read practical guides on comparing solar quotes, commercial solar for restaurants and hotels, and PM Surya Ghar rooftop guidance."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Blog' }]}
        kicker="Editorial & Guides"
        title="Solar Knowledge Center"
        subtitle="Practical buyer guides, commercial rooftop evaluations, and policy updates curated for Lucknow solar adopters."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-[#1F2937] rounded-xl w-full sm:w-fit max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-white dark:bg-[#263244] text-[#164059] dark:text-[#FBD40B]'
                      : 'text-[#64748B] dark:text-[#CBD5E1]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search blog articles"
              className="w-full md:w-72 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2 text-sm text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]"
            />
          </div>

          {articles.length === 0 ? (
            <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
              No matching articles found. Try clearing your search filter.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {articles.map((article) => (
                <BlogCard
                  key={article.slug}
                  slug={article.slug}
                  title={article.title}
                  titleNote={article.titleNote}
                  category={article.category}
                  status={article.status}
                  readTime={article.readTime}
                  excerpt={article.excerpt}
                  image={article.image}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultation } = useConsultation();
  const fallback = BLOG_ARTICLES.find((a) => a.slug === slug) ?? BLOG_ARTICLES[0];
  const [article, setArticle] = useState<BlogArticle>(fallback);
  const [related, setRelated] = useState<BlogArticle[]>(
    BLOG_ARTICLES.filter((a) => a.slug !== fallback.slug).slice(0, 3),
  );
  const [seo, setSeo] = useState<{ title?: string; desc?: string }>({});

  useEffect(() => {
    setArticle(fallback);
    if (!slug) return;
    fetch(`/api/v1/blogs/${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.item) {
          setArticle(mapToCard(d.item));
          setSeo({ title: d.item.seoTitle, desc: d.item.seoDescription });
        }
        if (Array.isArray(d.related) && d.related.length > 0) {
          setRelated(d.related.map(mapToCard));
        }
      })
      .catch(() => {});
  }, [slug, fallback]);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <>
      <SeoMeta
        title={seo.title || article.title}
        description={seo.desc || article.excerpt}
      />
      <PageBanner
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: article.title },
        ]}
        kicker={`${article.category} · ${article.readTime} · ${article.status}`}
        title={article.title}
        subtitle={article.titleNote || article.excerpt}
      />

      <article className="py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <SmartImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {article.disclaimer ? (
            <div className="p-5 rounded-xl bg-slate-50/70 dark:bg-[#1F2937] border border-[#FBD40B]/60 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#E5BE00] dark:text-[#FDE45C] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[#164059] dark:text-[#CBD5E1]">{article.disclaimer}</p>
            </div>
          ) : null}

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="text-xl sm:text-2xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  {section.heading}
                </h2>
                <p className="text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Social Sharing */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#164059] dark:text-white">
              <Share2 className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <span>Share Article:</span>
            </span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] font-semibold"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#1F2937] text-[#164059] dark:text-slate-200 font-semibold"
            >
              LinkedIn
            </a>
          </div>

          <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Need advice tailored to your property in Lucknow?
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Book a no-obligation site inspection with our engineering team.
              </p>
            </div>
            <PrimaryButton onClick={() => openConsultation('Residential Solar')}>
              Get Free Site Visit
            </PrimaryButton>
          </div>

          {/* Related Articles */}
          {related.length > 0 ? (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                Related Articles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="p-4 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 hover:border-[#FBD40B]"
                  >
                    <p className="text-[11px] font-semibold text-[#217B3F] dark:text-[#63A838]">
                      {rel.category}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#164059] dark:text-white line-clamp-2">
                      {rel.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="pt-2">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
